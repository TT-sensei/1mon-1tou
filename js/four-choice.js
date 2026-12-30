// 入力式だった問題を、同じ学年・教科の問題群から四択へそろえる。
// 誤答は決定的に選ぶので、同じ問題では毎回同じ選択肢になる（表示順だけシャッフル）。

const SINGLE_KANJI_DISTRACTORS = {
  '日': ['つき', 'やま', 'かわ'],
  '月': ['ひ', 'やま', 'かわ'],
  '人': ['つき', 'やま', 'かわ'],
  '年': ['つき', 'やま', 'かわ'],
  '木': ['ひ', 'め', 'て'],
  '水': ['ひ', 'き', 'め'],
  '火': ['みず', 'き', 'め'],
  '山': ['かわ', 'つき', 'あめ'],
  '川': ['やま', 'つき', 'あめ'],
  '口': ['め', 'みみ', 'て'],
  '目': ['くち', 'みみ', 'て'],
  '耳': ['くち', 'め', 'て'],
  '手': ['くち', 'め', 'みみ'],
  '雨': ['くち', 'め', 'みみ']
};

function hashText(text) {
  let hash = 2166136261;
  const value = String(text);
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededValue(seed, salt) {
  return hashText(seed + '|' + salt) / 4294967296;
}

export function normalizeChoiceKey(value) {
  const raw = String(value ?? '').trim();
  if (/^[^\p{L}\p{N}]{1,2}$/u.test(raw)) return raw;
  return String(value ?? '')
    .trim()
    .replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .replace(/[\s　、。・:：;；!！?？「」『』]/g, '')
    .toLowerCase();
}

function answerKind(value) {
  const text = String(value ?? '').trim();
  if (/^[+-]?[0-9０-９]/.test(text)) return 'numeric';
  if (/^[ぁ-んー]+$/.test(text)) return 'hiragana';
  if (/^[ァ-ヶー]+$/.test(text)) return 'katakana';
  if (/^[A-Za-z][A-Za-z0-9 .,'’!?~～-]*$/.test(text) && !/[ぁ-んァ-ヶ一-龯]/.test(text)) return 'english';
  if (/^[一-龯々]+$/.test(text)) return 'kanji';
  return 'phrase';
}

function numericValue(value) {
  const text = String(value ?? '').trim().replace(/,/g, '').replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0));
  const fraction = text.match(/^([+-]?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
  if (fraction) {
    const denominator = Number(fraction[2]);
    return denominator === 0 ? null : Number(fraction[1]) / denominator;
  }
  const match = text.match(/^[+-]?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
}

function isReadingQuestion(question) {
  return /読み方|読みは|読むと|読みかた/.test(String(question.question || ''));
}

function quotedTarget(question) {
  const match = String(question.question || '').match(/「([^」]+)」/);
  return match ? match[1] : '';
}

function formatNumber(value, decimals) {
  const rounded = Number(value.toFixed(decimals));
  return decimals > 0 ? rounded.toFixed(decimals) : String(Math.round(rounded));
}

function syntheticNumericChoices(answer) {
  const text = String(answer ?? '').trim();
  const out = [];
  const add = (value) => {
    const candidate = String(value).trim();
    if (candidate && normalizeChoiceKey(candidate) !== normalizeChoiceKey(text) && !out.some((item) => normalizeChoiceKey(item) === normalizeChoiceKey(candidate))) {
      out.push(candidate);
    }
  };

  const date = text.match(/^(\d+)年(\d+)月(\d+)日$/);
  if (date) {
    const y = Number(date[1]); const m = Number(date[2]); const d = Number(date[3]);
    [[y + 1, m, d], [y - 1, m, d], [y, m + 1, d], [y, m - 1, d], [y, m, d + 1], [y, m, d - 1]].forEach(([yy, mm, dd]) => {
      if (mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31) add(yy + '年' + mm + '月' + dd + '日');
    });
    return out;
  }
  const time = text.match(/^(\d+)時(\d+)分$/);
  if (time) {
    const total = Number(time[1]) * 60 + Number(time[2]);
    [30, -30, 60, -60, 10, -10].forEach((diff) => {
      const next = total + diff;
      if (next > 0) add(next < 60 ? next + '分' : (next % 60 === 0 ? Math.floor(next / 60) + '時間' : Math.floor(next / 60) + '時' + String(next % 60).padStart(2, '0') + '分'));
    });
    return out;
  }

  const ratio = text.match(/^(\d+)\s*[:：]\s*(\d+)$/);
  if (ratio) {
    const a = Number(ratio[1]);
    const b = Number(ratio[2]);
    [[a + 1, b], [a, b + 1], [a - 1, b], [a, b - 1], [b, a]].forEach(([x, y]) => {
      if (x > 0 && y > 0) add(x + ':' + y);
    });
    return out;
  }

  const fraction = text.match(/^([+-]?\d+)\s*\/\s*(\d+)(.*)$/);
  if (fraction) {
    const a = Number(fraction[1]);
    const b = Number(fraction[2]);
    const unit = fraction[3] || '';
    [[a + 1, b + 1], [a, b + 1], [a + 1, b], [a, b + 2], [a + 2, b + 2], [a - 1, b], [a, b - 1], [b, a]].forEach(([x, y]) => {
      if (y > 0 && x !== 0 && x * b !== a * y) add(x + '/' + y + unit);
    });
    return out;
  }

  const match = text.match(/^([+-]?\d+(?:\.\d+)?)(.*)$/);
  if (!match) return out;
  const raw = match[1];
  const unit = match[2] || '';
  const value = Number(raw);
  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
  const magnitude = Math.max(1, Math.pow(10, Math.floor(Math.log10(Math.abs(value) || 1))));
  let steps;
  if (unit === '年' && value > 1000) steps = [1, -1, 10, -10, 2, -2, 5, -5];
  else if (unit === '分') steps = [10, -10, 5, -5, 15, -15, 20, -20];
  else if (decimals > 0 && Math.abs(value) < 1) steps = [Math.pow(10, -decimals), -Math.pow(10, -decimals), 0.1, -0.1, 0.2, -0.2];
  else if (decimals > 0) steps = [1, -1, Math.pow(10, -decimals), -Math.pow(10, -decimals), 0.2, -0.2, 2, -2];
  else if (Math.abs(value) >= 20) steps = [magnitude, -magnitude, Math.max(5, magnitude / 2), -Math.max(5, magnitude / 2), 9, -9, 11, -11, 5, -5];
  else steps = [2, -2, 1, -1, 10, -10, 3, -3, 5, -5];
  steps.forEach((diff) => {
    const next = value + diff;
    if (value >= 0 && next <= 0) return;
    if (decimals === 0 && !Number.isInteger(next)) return;
    add(formatNumber(next, decimals) + unit);
  });

  const digits = raw.replace('-', '').replace('.', '');
  if (digits.length >= 2 && decimals === 0 && unit !== '年') {
    const swapped = digits.split('').reverse().join('');
    if (!swapped.startsWith('0')) add((value < 0 ? '-' : '') + swapped + unit);
    const placeSwap = digits.slice(1) + digits[0];
    if (!placeSwap.startsWith('0')) add((value < 0 ? '-' : '') + placeSwap + unit);
  }
  if (decimals > 0) {
    add(formatNumber(value * 10, Math.max(0, decimals - 1)) + unit);
    add(formatNumber(value / 10, decimals + 1) + unit);
    const swappedDecimal = raw.replace('-', '').split('').reverse().join('');
    if (!swappedDecimal.startsWith('.')) add((value < 0 ? '-' : '') + swappedDecimal + unit);
  }
  return out;
}

const KANA_SIMILAR = {
  'し': 'ち', 'ち': 'し', 'つ': 'す', 'す': 'つ',
  'じ': 'ぢ', 'ぢ': 'じ', 'ず': 'づ', 'づ': 'ず',
  'は': 'わ', 'わ': 'は',
  'か': 'が', 'が': 'か', 'き': 'ぎ', 'ぎ': 'き', 'く': 'ぐ', 'ぐ': 'く',
  'け': 'げ', 'げ': 'け', 'こ': 'ご', 'ご': 'こ', 'さ': 'ざ', 'ざ': 'さ',
  'た': 'だ', 'だ': 'た', 'て': 'で', 'で': 'て', 'と': 'ど', 'ど': 'と',
  'ひ': 'び', 'び': 'ひ', 'ぴ': 'び', 'み': 'に', 'に': 'み',
  'ら': 'な', 'な': 'ら', 'る': 'ぬ', 'ぬ': 'る', 'れ': 'ね', 'ね': 'れ', 'ろ': 'の', 'の': 'ろ'
};

function syntheticReadingChoices(answer) {
  const text = String(answer ?? '').trim();
  if (!/^[ぁ-んー]+$/.test(text) || text.length < 2) return [];
  const out = [];
  const priorities = new Map();
  const add = (value, priority = 5) => {
    if (/^[んっゃゅょー]/.test(value) && value[0] !== text[0]) return;
    if (/っ$/.test(value)) return;
    if (/ん$/.test(value) && !/ん$/.test(text)) return;
    if (/んん|っ[っんゃゅょ]/.test(value)) return;
    if (value && value !== text && /^[ぁ-んー]+$/.test(value) && !out.includes(value)) {
      out.push(value);
      priorities.set(value, priority);
    }
  };
  const chars = [...text];
  chars.forEach((ch, index) => {
    if (KANA_SIMILAR[ch]) add(chars.map((item, i) => (i === index ? KANA_SIMILAR[ch] : item)).join(''), 10);
    if ('ゃゅょ'.includes(ch)) add(chars.filter((_, i) => i !== index).join(''), 9);
    if ('やゆよ'.includes(ch)) add(chars.map((item, i) => (i === index ? { 'や': 'ゃ', 'ゆ': 'ゅ', 'よ': 'ょ' }[item] : item)).join(''), 9);
    if (ch === 'っ') add(chars.filter((_, i) => i !== index).join(''), 8);
    if (ch === 'ん') add(chars.filter((_, i) => i !== index).join(''), 6);
  });
  if (!text.includes('っ')) {
    const tsuIndex = chars.findIndex((ch, i) => i > 0 && /[かきくけこさしすせそたちつてとぱぴぷぺぽ]/.test(ch));
    if (tsuIndex > 0) add(text.slice(0, tsuIndex) + 'っ' + text.slice(tsuIndex), 7);
  }
  chars.forEach((ch, index) => {
    if (index > 0 && ch === 'う' && /[おこそとのほもよろごぞどぼぽ]/.test(chars[index - 1])) add(chars.filter((_, i) => i !== index).join(''), 9);
    if (index > 0 && ch === 'い' && /[えけせてねへめれげぜでべぺ]/.test(chars[index - 1])) add(chars.filter((_, i) => i !== index).join(''), 9);
  });
  if (text.endsWith('う')) add(text.slice(0, -1), 9);
  else if (/[おこそとのほもよろごぞどぼぽ]$/.test(text)) add(text + 'う', 8);
  if (text.endsWith('い')) add(text.slice(0, -1), 9);
  else if (/[えけせてねへめれげぜでべぺ]$/.test(text)) add(text + 'い', 8);
  for (let i = 0; i < chars.length - 1; i += 1) {
    const swapped = chars.slice();
    [swapped[i], swapped[i + 1]] = [swapped[i + 1], swapped[i]];
    add(swapped.join(''), 1);
  }
  return out.sort((a, b) => (priorities.get(b) + seededValue(text, b) * 0.8) - (priorities.get(a) + seededValue(text, a) * 0.8));
}

function candidateScore(question, candidateQuestion, candidate) {
  const answer = String(question.answer ?? '');
  const text = String(candidate ?? '');
  const seed = String(question.id || question.question || answer);
  let score = seededValue(seed, text) * 8;
  if (candidateQuestion && candidateQuestion.cat && candidateQuestion.cat === question.cat) score += 46;
  if (answerKind(text) === answerKind(answer)) score += 30;
  const lengthDiff = Math.abs([...text].length - [...answer].length);
  score += Math.max(0, 18 - lengthDiff * 3); if (lengthDiff >= 8) score -= (lengthDiff - 7) * 4;
  if (text[0] && text[0] === answer[0]) score += 5;
  if (text[text.length - 1] && text[text.length - 1] === answer[answer.length - 1]) score += 5;
  let suffix = 0;
  while (suffix < Math.min(text.length, answer.length) && text[text.length - 1 - suffix] === answer[answer.length - 1 - suffix]) suffix += 1;
  if (suffix >= 2) score += 10;
  else if (suffix === 1 && /[一-龯]/.test(answer[answer.length - 1])) score += 4;
  if (candidateQuestion && candidateQuestion.question) {
    const bigrams = (value) => new Set([...String(value)].slice(0, -1).map((ch, i) => ch + String(value)[i + 1]).filter((pair) => /[一-龯]/.test(pair)));
    const mine = bigrams(question.question);
    const theirs = bigrams(candidateQuestion.question);
    const shared = [...mine].filter((pair) => theirs.has(pair)).length;
    score += Math.min(15, shared * 3);
    if (/の一つは|ひとつは|何を|どうする|どうなる/.test(String(question.question || '')) && shared >= 4) score -= 26;
  }

  const answerNumber = numericValue(answer);
  const candidateNumber = numericValue(text);
  if (answerNumber !== null && candidateNumber !== null) {
    const ratio = Math.abs(candidateNumber - answerNumber) / Math.max(0.01, Math.abs(answerNumber));
    score += Math.max(0, 24 - Math.abs(Math.log10(ratio + 0.01) + 0.4) * 10);
    const answerUnit = String(answer).replace(/^[+-]?[0-9.,/]+/, '');
    const candidateUnit = String(text).replace(/^[+-]?[0-9.,/]+/, '');
    if (answerUnit === candidateUnit) score += 18;
    if (String(answer).includes('/') && Number.isInteger(candidateNumber) && !Number.isInteger(answerNumber)) score -= 14;
  }
  if (answerKind(answer) === 'english') {
    const answerWords = answer.trim().split(/\s+/).length;
    const candidateWords = text.trim().split(/\s+/).length;
    score += Math.max(0, 16 - Math.abs(answerWords - candidateWords) * 5); if (Math.abs(answerWords - candidateWords) >= 3) score -= 24;
    if (/[?.!]$/.test(answer) === /[?.!]$/.test(text)) score += 6;
  }
  return score;
}

function isUsableCandidate(question, candidateQuestion, candidate, used) {
  const answerKey = normalizeChoiceKey(question.answer);
  const candidateKey = normalizeChoiceKey(candidate);
  if (!candidateKey || candidateKey === answerKey || used.has(candidateKey)) return false;
  if (candidateQuestion && candidateQuestion.id && question.id && candidateQuestion.id === question.id) return false;
  const answerNumber = numericValue(question.answer);
  const candidateNumber = numericValue(candidate);
  if (!/^[0-9]+(?:、[0-9]+)+$/.test(String(question.answer).trim()) && answerNumber !== null && candidateNumber !== null && Math.abs(answerNumber - candidateNumber) < 1e-9) return false;
  const readingPair = isReadingQuestion(question) && answerKind(question.answer) === 'hiragana' && answerKind(candidate) === 'hiragana';
  if (!readingPair && !/^[0-9]+(?:、[0-9]+)+$/.test(String(question.answer).trim()) && answerKind(question.answer) !== 'english' && answerKind(candidate) !== 'english' && answerKey.length >= 2 && candidateKey.length >= 2 && (answerKey.includes(candidateKey) || candidateKey.includes(answerKey))) return false;
  if (answerKind(question.answer) !== 'numeric' && answerKind(candidate) !== 'numeric') {
    for (let i = 0; i + 5 <= answerKey.length; i += 1) {
      if (candidateKey.includes(answerKey.slice(i, i + 5))) return false;
    }
  }
  const target = quotedTarget(question);
  if (target && candidateQuestion && quotedTarget(candidateQuestion) === target) return false;
  const SYNONYM_PAIRS = [
    ['むだづかいを防ぐため', '無駄な買い物を減らすため'],
    ['共通点と相違点', '共通点と違い'],
    ['避難場所', '避難所']
  ];
  const answerText = String(question.answer ?? '').trim();
  const candidateText = String(candidate ?? '').trim();
  if (SYNONYM_PAIRS.some(([a, b]) => (answerText === a && candidateText === b) || (answerText === b && candidateText === a))) return false;
  if ((candidateText === 'はい' || candidateText === 'いいえ') && answerText !== 'はい' && answerText !== 'いいえ') return false;
  const symbolOnly = (value) => /^[^\p{L}\p{N}]+$/u.test(String(value).trim());
  const unitOnly = (value) => /^(?:cm²|cm³|m²|m³|mm|cm|km|kg|mg|mL|L|dL|℃|％|%|g|kcal|cal)$/.test(String(value).trim());
  if (unitOnly(candidate) && !unitOnly(question.answer)) return false;
  if (symbolOnly(candidate) && !symbolOnly(question.answer)) return false;
  if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(String(candidate)) && !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(String(question.answer))) return false;
  return true;
}

function pickCandidates(question, pool, count) {
  const used = new Set([normalizeChoiceKey(question.answer)]);
  const usedNumbers = new Set();
  const simpleNumeric = (value) => {
    const match = String(value ?? '').trim().match(/^[+-]?\d+(?:\.\d+)?(?:\s*\/\s*\d+)?(.*)$/);
    return match ? { value: numericValue(value), unit: match[1] || '' } : null;
  };
  const answerNumeric = simpleNumeric(question.answer);
  if (answerNumeric && answerNumeric.value !== null) usedNumbers.add(answerNumeric.unit + '|' + answerNumeric.value);
  const picked = [];
  const add = (candidate) => {
    const text = String(candidate ?? '').trim();
    if (!isUsableCandidate(question, null, text, used)) return false;
    const numeric = simpleNumeric(text);
    if (numeric && numeric.value !== null && usedNumbers.has(numeric.unit + '|' + numeric.value)) return false;
    if (numeric && numeric.value !== null) usedNumbers.add(numeric.unit + '|' + numeric.value);
    used.add(normalizeChoiceKey(text));
    picked.push(text);
    return true;
  };

  const target = quotedTarget(question);
  if (SINGLE_KANJI_DISTRACTORS[target] && /読み方の一つ/.test(question.question || '')) {
    SINGLE_KANJI_DISTRACTORS[target].forEach(add);
    return picked.slice(0, count);
  }

  const binary = String(question.question || '').match(/([^？]{1,24})？([^？]{1,16})？$/);
  if (binary) {
    const sides = [binary[1].split('、').pop().trim(), binary[2].trim()];
    const answerText = String(question.answer).trim();
    if (sides.includes(answerText) || sides[0].endsWith(answerText)) {
      const other = sides.find((side) => side !== answerText);
      const extras = {
        '前の日': ['後の日', '同じ日', 'どちらでもない'],
        '後の日': ['前の日', '同じ日', 'どちらでもない'],
        '大きく書く': ['小さく書く', '書かない', 'どちらでもよい'],
        '小さく書く': ['大きく書く', '書かない', 'どちらでもよい'],
        '同じ': ['ちがう', '場合による', '決まっていない'],
        'ちがう': ['同じ', '場合による', '決まっていない']
      };
      (extras[answerText] || [other, 'どちらでもない', '場合による']).forEach(add);
      return picked.slice(0, count);
    }
  }

  const eitherPatterns = [
    /(.+)・(.+?)のどちら/,
    /(.+)と(.+?)のどちら/,
    /(.+)と(.+?)では、.*どちら/
  ];
  for (const pattern of eitherPatterns) {
    const either = String(question.question || '').match(pattern);
    if (!either) continue;
    const cleanOption = (value) => { const text = String(value).split(/[、。]/).pop().split('は').pop().trim(); return /[方側]$/.test(text) ? text.split('の').pop().trim() : text; };
    const options = [cleanOption(either[1]), cleanOption(either[2])];
    const answerText = String(question.answer).trim();
    const matchedIndex = options.findIndex((option) => option === answerText || option.endsWith(answerText));
    if (matchedIndex < 0) continue;
    const other = options[1 - matchedIndex];
    if (answerKind(answerText) !== 'numeric') {
      add(other);
      ['どちらでもない', '場合による'].forEach((candidate) => { if (picked.length < count) add(candidate); });
      return picked.slice(0, count);
    }
    add(other);
    break;
  }

  const symbolDistractors = {
    '。': ['、', '？', '！'],
    '、': ['。', '？', '！'],
    '℃': ['％', 'cm', 'g'],
    '％': ['℃', 'cm', 'g'],
    '%': ['℃', 'cm', 'g']
  };
  if (symbolDistractors[String(question.answer).trim()]) {
    symbolDistractors[String(question.answer).trim()].forEach(add);
    return picked.slice(0, count);
  }
  const listed = String(question.question || '').match(/どれ[？?]\s*([^？?]+)$/);
  if (listed) {
    listed[1].split(/[、,]/).map((item) => item.trim()).filter(Boolean).forEach(add);
    if (picked.length >= count) return picked.slice(0, count);
  }

  const directions = ['北', '南', '東', '西', '北東', '北西', '南東', '南西'];
  if (directions.includes(String(question.answer).trim())) {
    directions.filter((direction) => direction !== String(question.answer).trim())
      .sort((a, b) => seededValue(String(question.id || question.question), b) - seededValue(String(question.id || question.question), a))
      .forEach((candidate) => { if (picked.length < count) add(candidate); });
    return picked.slice(0, count);
  }

  const listAnswer = String(question.answer).trim().match(/^[0-9]+(?:、[0-9]+)+$/);
  if (listAnswer) {
    const numbers = String(question.answer).trim().split('、').map(Number);
    const variants = [
      [...numbers.slice(0, -1), numbers[numbers.length - 1] + 1],
      [0, ...numbers.slice(1)],
      numbers.slice(0, -1),
      [...numbers, numbers[numbers.length - 1] + 1]
    ];
    variants.forEach((variant) => { if (picked.length < count) add(variant.join('、')); });
    return picked.slice(0, count);
  }

  const yesNo = {
    'いえる': ['いえない', '場合による', 'どちらでもよい'],
    'いえない': ['いえる', '場合による', 'どちらでもよい'],
    'はい': ['いいえ', '場合による', 'どちらでもよい'],
    'いいえ': ['はい', '場合による', 'どちらでもよい'],
    'ある': ['ない', '場合による', 'どちらでもよい'],
    'ない': ['ある', '場合による', 'どちらでもよい'],
    'できる': ['できない', '場合による', 'どちらでもよい'],
    'できない': ['できる', '場合による', 'どちらでもよい']
  };
  if (yesNo[String(question.answer).trim()]) {
    yesNo[String(question.answer).trim()].forEach(add);
    return picked.slice(0, count);
  }

  const kind = answerKind(question.answer);
  if (kind === 'numeric') {
    syntheticNumericChoices(question.answer)
      .sort((a, b) => candidateScore(question, null, b) - candidateScore(question, null, a))
      .forEach((candidate) => { if (picked.length < count) add(candidate); });
    if (picked.length >= count) return picked;
  }

  if (isReadingQuestion(question) && kind === 'hiragana') {
    syntheticReadingChoices(question.answer)
      .forEach((candidate) => { if (picked.length < Math.min(count, String(question.answer).length <= 2 ? 1 : 3)) add(candidate); });
  }

  const openEnded = /の一つは|ひとつは|例を|例は/.test(String(question.question || ''));
  const candidates = [];
  const seen = new Set();
  pool.forEach((candidateQuestion) => {
    const candidate = candidateQuestion && candidateQuestion.answer;
    const key = normalizeChoiceKey(candidate);
    if (!key || seen.has(key)) return;
    seen.add(key);
    if (!isUsableCandidate(question, candidateQuestion, candidate, used)) return;
    const group = (value) => {
      const kind = answerKind(value);
      return kind === 'numeric' || kind === 'english' ? kind : 'japanese';
    };
    if (group(candidate) !== group(question.answer)) return;
    if (isReadingQuestion(question) && answerKind(question.answer) === 'hiragana' && answerKind(candidate) !== 'hiragana') return;
    let score = candidateScore(question, candidateQuestion, candidate);
    if (openEnded && candidateQuestion.cat === question.cat) score -= 42;
    if (isReadingQuestion(question) && !isReadingQuestion(candidateQuestion)) score -= 70;
    candidates.push({ candidate: String(candidate).trim(), score });
  });
  candidates.sort((a, b) => b.score - a.score);
  candidates.forEach(({ candidate }) => { if (picked.length < count) add(candidate); });

  if (picked.length < count && isReadingQuestion(question)) {
    syntheticReadingChoices(question.answer).forEach((candidate) => { if (picked.length < count) add(candidate); });
  }
  if (picked.length < count && kind === 'numeric') {
    syntheticNumericChoices(question.answer).forEach((candidate) => { if (picked.length < count) add(candidate); });
  }
  if (picked.length < count) {
    const unitChoices = { mL: ['L', 'cm', 'g'], kcal: ['cal', 'g', 'mg'], cm: ['mm', 'm', 'km'], kg: ['g', 'mg', 't'] };
    (unitChoices[String(question.answer).trim()] || []).forEach((candidate) => { if (picked.length < count) add(candidate); });
  }
  if (picked.length < count) {
    pool.forEach((candidateQuestion) => {
      if (picked.length < count && candidateQuestion && isUsableCandidate(question, candidateQuestion, candidateQuestion.answer, used)) add(candidateQuestion.answer);
    });
  }
  return picked.slice(0, count);
}

export function ensureFourChoices(questions) {
  const pool = Array.isArray(questions) ? questions : [];
  return pool.map((question) => {
    if (Array.isArray(question.choices) && question.choices.length === 4) {
      return { ...question, type: 'choice' };
    }
    const distractors = pickCandidates(question, pool, 3);
    return {
      ...question,
      type: 'choice',
      choices: [String(question.answer), ...distractors]
    };
  });
}
