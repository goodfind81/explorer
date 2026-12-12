/* ==========================================================
   question-generators.js
   Procedural generators for math practice questions.
   Each generator returns an object:
     { question, answer, explanation, choices? }
   Some generators return multiple-choice (for quizzes),
   others return write-the-answer (for daily homework).

   Skills covered:
     - Place value identification
     - Expanded form (whole + decimals, with/without exponents)
     - Number names (word form)
     - Standard form
     - Compare decimals
     - Round decimals (whole, tenth, hundredth, hundred, thousand)
     - Add / subtract decimals
     - Estimate sums/differences
     - Powers of 10 / exponents
     - Fractions ↔ decimals

   Chapters import only the generators they need.
   ========================================================== */

/* ---------- Random helpers ---------- */

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatNumber(n) {
  // Adds commas to a whole number: 1234567 -> "1,234,567"
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/* ==========================================================
   SKILL: Round to a place (whole number or decimal)
   Generates a decimal and asks for it rounded to a target place.
   ========================================================== */

/**
 * Round a decimal to a specific place.
 * @param {string} targetPlace - "whole" | "tenth" | "hundredth" | "hundred" | "thousand"
 * @param {object} opts - { multipleChoice: bool, difficulty: "easy"|"medium"|"hard" }
 */

export function roundToPlace(targetPlaceOrOpts, opts = {}) {
  // Support two calling conventions:
  //   1. roundToPlace("tenth")                     — positional
  //   2. roundToPlace({ place: "tenth", ...opts }) — options object
  let targetPlace;
  if (typeof targetPlaceOrOpts === "object" && targetPlaceOrOpts !== null) {
    targetPlace = targetPlaceOrOpts.place;
    opts = targetPlaceOrOpts;
  } else {
    targetPlace = targetPlaceOrOpts;
  }

  const mc = opts.multipleChoice !== false;
  const diff = opts.difficulty || "medium";

  // Sometimes produce a "clean" number that already stops at the
  // target place (e.g., 168.8 when rounding to the tenth), so the
  // student learns what to do when there's no digit to round with.
  const cleanChance = 0.2; // 20% of the time
  const isClean = Math.random() < cleanChance;

  // Generate a random decimal based on target place and difficulty
  let value;
  const placeValue = {
    "thousand":   { decimals: 0, maxWhole: 999999 },
    "hundred":    { decimals: 0, maxWhole: 99999 },
    "whole":      { decimals: isClean ? 0 : randInt(1, 2), maxWhole: 999 },
    "tenth":      { decimals: isClean ? 1 : 2, maxWhole: 999 },
    "hundredth":  { decimals: isClean ? 2 : 3, maxWhole: 999 }
  }[targetPlace];

  if (!placeValue) throw new Error("Unknown target place: " + targetPlace);

  const wholePart = randInt(1, placeValue.maxWhole);
  let decimalPart = "";
  for (let i = 0; i < placeValue.decimals; i++) {
    decimalPart += randInt(0, 9);
  }
  value = decimalPart ? parseFloat(`${wholePart}.${decimalPart}`) : wholePart;

  const answer = roundNumber(value, targetPlace);
  const explanation = buildRoundingExplanation(value, targetPlace, answer);

  if (!mc) {
    return {
      question: `Round ${value} to the nearest ${placeLabel(targetPlace)}.`,
      answer: answer.toString(),
      explanation
    };
  }

  const choices = buildRoundingChoices(value, targetPlace, answer);
  const correctIdx = choices.indexOf(answer.toString());

  return {
    question: `Round ${value} to the nearest ${placeLabel(targetPlace)}.`,
    options: choices.map(c => c.toString()),
    correct: correctIdx === -1 ? 0 : correctIdx,
    explanation
  };
}

function roundNumber(value, place) {
  const factor = {
    "whole": 1,
    "tenth": 10,
    "hundredth": 100,
    "hundred": 0.01,
    "thousand": 0.001
  }[place];

  if (place === "whole") {
    return Math.round(value);
  } else if (place === "tenth" || place === "hundredth") {
    return Math.round(value * factor) / factor;
  } else {
    // hundred / thousand: factor is a divisor (0.01, 0.001)
    const divisor = place === "hundred" ? 100 : 1000;
    return Math.round(value / divisor) * divisor;
  }
}

function placeLabel(place) {
  return {
    "whole": "whole number",
    "tenth": "tenth",
    "hundredth": "hundredth",
    "hundred": "hundred",
    "thousand": "thousand"
  }[place];
}

function buildRoundingExplanation(value, place, answer) {
  const valueStr = value.toString();
  if (place === "whole") {
    const decimal = valueStr.split(".")[1] || "";
    const firstDecimal = decimal[0];
    if (firstDecimal === undefined) {
      return `${value} is already a whole number — there's no digit after the decimal point. So the answer stays the same: ${answer}. (Hint: imagine ${value}.0 — the 0 is less than 5, so you keep the whole number.)`;
    }
    const roundsUp = parseInt(firstDecimal) >= 5;
    return `Look at the digit after the decimal: ${firstDecimal}. ${roundsUp ? "Since it's 5 or more, round UP." : "Since it's less than 5, keep the whole number."} So ${value} rounds to ${answer}.`;
  }
  if (place === "tenth" || place === "hundredth") {
    const decimals = valueStr.split(".")[1] || "";
    const idx = place === "tenth" ? 1 : 2;
    const digitAfter = decimals[idx];
    if (digitAfter === undefined) {
      return `${value} already stops at the ${place}s place. There's no digit after it to round with, so the answer stays the same: ${answer}. (Hint: imagine a 0 — ${value} = ${value}0 — and 0 is less than 5, so you keep the digit.)`;
    }
    const roundsUp = parseInt(digitAfter) >= 5;
    return `Look at the digit to the right of the ${place}s place: ${digitAfter}. ${roundsUp ? "Since it's 5 or more, round UP." : "Since it's less than 5, keep the same."} So ${value} rounds to ${answer}.`;
  }
  // hundred / thousand
  const divisor = place === "hundred" ? 100 : 1000;
  const remainder = value % divisor;
  const half = divisor / 2;
  const roundsUp = remainder >= half;
  return `Find the nearest ${place}: multiples of ${divisor} are ${Math.floor(value/divisor)*divisor} and ${Math.ceil(value/divisor)*divisor}. ${value} is closer to ${answer}.`;
}

function buildRoundingChoices(value, place, correctAnswer) {
  const wrongs = new Set();
  const correctStr = correctAnswer.toString();

  // Plausible wrong answers based on common mistakes
  const valueStr = value.toString();
  const decimals = valueStr.split(".")[1] || "";

  // Mistake 1: Round to a different place
  if (place === "tenth") {
    wrongs.add(roundNumber(value, "whole").toString());
    wrongs.add(roundNumber(value, "hundredth").toString());
  } else if (place === "hundredth") {
    wrongs.add(roundNumber(value, "tenth").toString());
  } else if (place === "whole") {
    wrongs.add(Math.floor(value).toString());
    wrongs.add(Math.ceil(value).toString());
  } else if (place === "hundred") {
    wrongs.add((Math.round(value / 10) * 10).toString());
    wrongs.add((Math.round(value / 1000) * 1000).toString());
  } else if (place === "thousand") {
    wrongs.add((Math.round(value / 100) * 100).toString());
  }

  // Mistake 2: Off by one in the rounding place
  const delta = place === "whole" ? 1 : (place === "tenth" ? 0.1 : place === "hundredth" ? 0.01 : (place === "hundred" ? 100 : 1000));
  wrongs.add((correctAnswer + delta).toString());
  wrongs.add((correctAnswer - delta).toString());

  wrongs.delete(correctStr);

  const wrongList = [...wrongs].slice(0, 3);
  return shuffleArray([correctStr, ...wrongList]);
}

function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ==========================================================
   SKILL: Identify the value of a digit in a number
   ========================================================== */

/**
 * Ask for the value of a specific digit in a large number.
 * Example: "In 6,346,105, what is the value of the digit 4?"
 */
export function identifyDigitValue(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const digits = randInt(6, 9); // 6-9 digit number
  let numberStr = "";
  for (let i = 0; i < digits; i++) {
    const d = i === 0 ? randInt(1, 9) : randInt(0, 9);
    numberStr += d;
  }
  const number = parseInt(numberStr);
  const formatted = formatNumber(number);

  // Pick a digit position
  const targetIdx = randInt(0, digits - 1);
  const targetDigit = parseInt(numberStr[targetIdx]);
  const placeFromRight = digits - 1 - targetIdx;
  const placeValue = Math.pow(10, placeFromRight);
  const digitValue = targetDigit * placeValue;

  const placeName = [
    "ones", "tens", "hundreds", "thousands",
    "ten thousands", "hundred thousands",
    "millions", "ten millions", "hundred millions"
  ][placeFromRight];

  const explanation = `The digit ${targetDigit} is in the ${placeName} place. So its value is ${targetDigit} × ${formatNumber(placeValue)} = ${formatNumber(digitValue)}.`;

  if (!mc) {
    return { 
      question: `In ${formatted}, what is the value of the digit ${targetDigit}?`,
      answer: formatNumber(digitValue),
      explanation
    };
  }

  const wrongs = new Set();
  wrongs.add(formatNumber(targetDigit));
  wrongs.add(formatNumber(targetDigit * Math.pow(10, placeFromRight + 1)));
  wrongs.add(formatNumber(targetDigit * Math.pow(10, Math.max(0, placeFromRight - 1))));
  wrongs.delete(formatNumber(digitValue));

  const choices = shuffleArray([
    formatNumber(digitValue),
    ...[...wrongs].slice(0, 3)
  ]);
  const correctIdx = choices.indexOf(formatNumber(digitValue));

  return {
    question: `In ${formatted}, what is the value of the digit ${targetDigit}?`,
    options: choices,
    correct: correctIdx,
    explanation
  };
}

/* ==========================================================
   SKILL: Write a number in expanded form (whole numbers, with exponents)
   ========================================================== */

/**
 * Write a large whole number in expanded form with exponents.
 * Example: 720,080 → (7×10⁵) + (2×10⁴) + (8×10¹)
 */
export function expandedFormWhole(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const digits = randInt(5, 7);
  let numberStr = "";
  for (let i = 0; i < digits; i++) {
    const d = i === 0 ? randInt(1, 9) : randInt(0, 9);
    numberStr += d;
  }
  const number = parseInt(numberStr);

  // Build expanded form (skip zeros)
  const terms = [];
  const values = [];
  for (let i = 0; i < digits; i++) {
    const d = parseInt(numberStr[i]);
    if (d === 0) continue;
    const exp = digits - 1 - i;
    terms.push(`(${d} × 10^${exp})`);
    values.push(d * Math.pow(10, exp));
  }

  const answer = terms.join(" + ");
  const explanation = `Each non-zero digit is multiplied by its place value. The digit in the 10^${digits-1} place has exponent ${digits-1}, the next has ${digits-2}, and so on.`;

  if (!mc) {
    return {
      question: `Write ${formatNumber(number)} in expanded form using exponents.`,
      answer: answer,
      explanation
    };
  }

  // Wrong choices
  const wrongA = values.join(" + "); // no exponents
  const wrongB = terms.slice().reverse().join(" + "); // reversed
  const wrongC = terms.map(t => t.replace(/10\^(\d+)/, (_, e) => `10^${parseInt(e)+1}`)).join(" + "); // off-by-one exponents

  const choices = shuffleArray([answer, wrongA, wrongB, wrongC]);
  const correctIdx = choices.indexOf(answer);

  return {
    question: `Write ${formatNumber(number)} in expanded form using exponents.`,
    options: choices,
    correct: correctIdx,
    explanation
  };
}

/* ==========================================================
   SKILL: Expanded form of a decimal
   ========================================================== */

/**
 * Example: 4.68 → (4 × 1) + (6 × 1/10) + (8 × 1/100)
 */
export function expandedFormDecimal(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const whole = randInt(0, 999);
  const tenths = randInt(0, 9);
  const hundredths = randInt(0, 9);
  const thousandths = opts.includeThousandths ? randInt(0, 9) : null;

  let decimalStr = `${whole}.${tenths}${hundredths}`;
  if (thousandths !== null) decimalStr += `${thousandths}`;
  const number = parseFloat(decimalStr);

  const terms = [];
  if (whole > 0) {
    const wholeStr = whole.toString();
    for (let i = 0; i < wholeStr.length; i++) {
      const d = parseInt(wholeStr[i]);
      if (d === 0) continue;
      const exp = wholeStr.length - 1 - i;
      terms.push(`(${d} × ${exp === 0 ? "1" : "10^" + exp})`);
    }
  }
  if (tenths > 0) terms.push(`(${tenths} × 1/10)`);
  if (hundredths > 0) terms.push(`(${hundredths} × 1/100)`);
  if (thousandths !== null && thousandths > 0) terms.push(`(${thousandths} × 1/1,000)`);

  const answer = terms.join(" + ");
  const explanation = `Each digit is multiplied by its place value. The digits after the decimal point use fractions: 1/10 for tenths, 1/100 for hundredths, 1/1,000 for thousandths.`;

  if (!mc) {
    return {
      question: `Write ${number} in expanded form.`,
      answer,
      explanation
    };
  }

  // Distractors
  const wrongA = terms.map(t => t.replace("1/10", "1/100").replace("1/100", "1/10")).join(" + ");
  const wrongB = terms.join(" × ");
  const wrongC = terms.slice().reverse().join(" + ");
  const choices = shuffleArray([answer, wrongA, wrongB, wrongC]);
  const correctIdx = choices.indexOf(answer);

  return {
    question: `Write ${number} in expanded form.`,
    options: choices,
    correct: correctIdx,
    explanation
  };
}

/* ==========================================================
   SKILL: Write a number name (word form)
   ========================================================== */

const ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const TEENS = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function threeDigitToWords(n) {
  if (n === 0) return "";
  if (n < 10) return ONES[n];
  if (n < 20) return TEENS[n - 10];
  if (n < 100) {
    const t = Math.floor(n / 10);
    const o = n % 10;
    return TENS[t] + (o > 0 ? "-" + ONES[o] : "");
  }
  const h = Math.floor(n / 100);
  const rest = n % 100;
  return ONES[h] + " hundred" + (rest > 0 ? " " + threeDigitToWords(rest) : "");
}

function wholeToWords(n) {
  if (n === 0) return "zero";
  const parts = [];
  const groups = ["", " thousand", " million", " billion"];
  let g = 0;
  while (n > 0) {
    const chunk = n % 1000;
    if (chunk > 0) {
      parts.unshift(threeDigitToWords(chunk) + groups[g]);
    }
    n = Math.floor(n / 1000);
    g++;
  }
  return parts.join(" ");
}

/**
 * Write a whole number in word form.
 */
export function numberNameWhole(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const number = randInt(10000, 99999999);
  const answer = wholeToWords(number);
  const explanation = `Break the number into groups (ones, thousands, millions) and name each group.`;

  if (!mc) {
    return {
      question: `Write ${formatNumber(number)} in word form.`,
      answer,
      explanation
    };
  }

  const wrongA = answer.replace("thousand", "hundred");
  const wrongB = answer.split(" ").reverse().join(" ");
  const wrongC = answer + " hundred";
  const choices = shuffleArray([answer, wrongA, wrongB, wrongC]);
  const correctIdx = choices.indexOf(answer);

  return {
    question: `Write ${formatNumber(number)} in word form.`,
    options: choices,
    correct: correctIdx,
    explanation
  };
}

/* ==========================================================
   SKILL: Write number name for a decimal
   ========================================================== */

/**
 * Example: 4.68 → "four and sixty-eight hundredths"
 */
export function numberNameDecimal(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const whole = randInt(0, 999);
  const tenths = randInt(0, 9);
  const hundredths = randInt(0, 9);
  const thousandths = opts.includeThousandths ? randInt(0, 9) : null;

  let decStr = `${tenths}${hundredths}${thousandths !== null ? thousandths : ""}`;
  const number = parseFloat(`${whole}.${decStr}`);

  const fracNum = parseInt(decStr);
  const denomName = thousandths !== null ? "thousandths"
    : hundredths > 0 ? "hundredths"
    : "tenths";

  const wholeName = whole > 0 ? wholeToWords(whole) : "";
  const fracName = wholeToWords(fracNum);

  const answer = (wholeName ? `${wholeName} and ` : "") + `${fracName} ${denomName}`;
  const explanation = `Say the whole-number part, then "and", then the fraction name. The last digit's place tells you the denominator: tenths, hundredths, or thousandths.`;

  if (!mc) {
    return {
      question: `Write ${number} in word form.`,
      answer,
      explanation
    };
  }

  const wrongA = (wholeName ? `${wholeName} and ` : "") + `${fracName} tenths`;
  const wrongB = (wholeName ? `${wholeName} and ` : "") + `${fracName} thousandths`;
  const wrongC = (wholeName ? `${wholeName} point ` : "") + `${fracName}`;
  const choices = shuffleArray([answer, wrongA, wrongB, wrongC]);
  const correctIdx = choices.indexOf(answer);

  return {
    question: `Write ${number} in word form.`,
    options: choices,
    correct: correctIdx,
    explanation
  };
}

/* ==========================================================
   SKILL: Write from words to standard form
   ========================================================== */

/**
 * Reverse of numberName — take words, produce the number.
 * (We generate a number, then describe it in words, and ask for standard form.)
 */
export function standardFromWords(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const number = randInt(10000, 99999999);
  const wordForm = wholeToWords(number);
  const answer = formatNumber(number);
  const explanation = `Align each word to its place: thousands, hundreds, tens, ones. ${wordForm} → ${formatNumber(number)}.`;

  if (!mc) {
    return {
      question: `Write "${wordForm}" in standard form.`,
      answer: answer.replace(/,/g, ""),
      explanation
    };
  }

  const wrongA = formatNumber(number * 10);
  const wrongB = formatNumber(Math.floor(number / 10));
  const wrongC = formatNumber(number + 100);
  const choices = shuffleArray([answer, wrongA, wrongB, wrongC]);
  const correctIdx = choices.indexOf(answer);

  return {
    question: `Write "${wordForm}" in standard form.`,
    options: choices,
    correct: correctIdx,
    explanation
  };
}
/* ==========================================================
   SKILL: Compare two decimals
   ========================================================== */

/**
 * Compare two decimals with <, >, or =.
 */
export function compareDecimals(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const a = generateDecimal(randInt(0, 3), randInt(0, 3));
  const b = generateDecimal(randInt(0, 3), randInt(0, 3));

  let answer;
  if (a < b) answer = "<";
  else if (a > b) answer = ">";
  else answer = "=";

  const explanation = `Line up the decimal points and compare digit by digit from left to right. ${a} ${answer} ${b}.`;

  if (!mc) {
    return {
      question: `Compare: ${a} ___ ${b}  (Write <, >, or =)`,
      answer,
      explanation
    };
  }

  const choices = shuffleArray(["<", ">", "="]).slice(0, 3);
  // Ensure answer is included
  if (!choices.includes(answer)) choices[0] = answer;
  return {
    question: `Which symbol makes this true?  ${a} ___ ${b}`,
    options: choices,
    correct: choices.indexOf(answer),
    explanation
  };
}

function generateDecimal(maxWholeDigits = 2, maxDecimalDigits = 3) {
  const whole = maxWholeDigits === 0 ? 0 : randInt(0, Math.pow(10, maxWholeDigits) - 1);
  const dCount = randInt(1, maxDecimalDigits);
  let decStr = "";
  for (let i = 0; i < dCount; i++) decStr += randInt(0, 9);
  return parseFloat(`${whole}.${decStr}`);
}

/* ==========================================================
   SKILL: Order decimals (least to greatest, greatest to least)
   ========================================================== */

export function orderDecimals(opts = {}) {
  const count = opts.count || 4;
  const direction = opts.direction || "least"; // "least" | "greatest"

  const numbers = new Set();
  while (numbers.size < count) {
    numbers.add(generateDecimal(2, 3));
  }
  const list = [...numbers];

  const sorted = [...list].sort((a, b) => a - b);
  const answer = direction === "least" ? sorted : sorted.reverse();

  const explanation = `${direction === "least" ? "Least to greatest" : "Greatest to least"}: line up the decimal points and compare digit by digit. ${answer.join(", ")}.`;

  return {
    question: `Order these from ${direction === "least" ? "least to greatest" : "greatest to least"}: ${list.join(", ")}`,
    answer: answer.join(", "),
    explanation
  };
}

/* ==========================================================
   SKILL: Add decimals
   ========================================================== */

export function addDecimals(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const termCount = opts.termCount || 2;
  const terms = [];
  for (let i = 0; i < termCount; i++) {
    terms.push(generateDecimal(3, 2));
  }

  const rawSum = terms.reduce((a, b) => a + b, 0);
  const answer = parseFloat(rawSum.toFixed(2));

  const formattedTerms = terms.map(t => t.toFixed(2)).join(" + ");
  const explanation = `Line up the decimal points and add: ${formattedTerms} = ${answer.toFixed(2)}.`;

  if (!mc) {
    return {
      question: `What is the sum?  ${formattedTerms}`,
      answer: answer.toFixed(2),
      explanation
    };
  }

  const wrongA = (answer + 0.1).toFixed(2);
  const wrongB = (answer - 0.01).toFixed(2);
  const wrongC = (answer + 1).toFixed(2);
  const choices = shuffleArray([answer.toFixed(2), wrongA, wrongB, wrongC]);
  return {
    question: `What is the sum?  ${formattedTerms}`,
    options: choices,
    correct: choices.indexOf(answer.toFixed(2)),
    explanation
  };
}

/* ==========================================================
   SKILL: Subtract decimals
   ========================================================== */

export function subtractDecimals(opts = {}) {
  const mc = opts.multipleChoice !== false;
  let a = generateDecimal(3, 2);
  let b = generateDecimal(3, 2);
  if (b > a) [a, b] = [b, a]; // ensure no negative result

  const answer = parseFloat((a - b).toFixed(2));
  const explanation = `Line up the decimal points and subtract: ${a.toFixed(2)} − ${b.toFixed(2)} = ${answer.toFixed(2)}.`;

  if (!mc) {
    return {
      question: `What is the difference?  ${a.toFixed(2)} − ${b.toFixed(2)}`,
      answer: answer.toFixed(2),
      explanation
    };
  }

  const wrongA = (answer + 0.1).toFixed(2);
  const wrongB = (answer - 0.01).toFixed(2);
  const wrongC = (answer + 1).toFixed(2);
  const choices = shuffleArray([answer.toFixed(2), wrongA, wrongB, wrongC]);
  return {
    question: `What is the difference?  ${a.toFixed(2)} − ${b.toFixed(2)}`,
    options: choices,
    correct: choices.indexOf(answer.toFixed(2)),
    explanation
  };
}

/* ==========================================================
   SKILL: Estimate sum by rounding each addend
   ========================================================== */

/**
 * Estimate a sum by rounding each addend to a target place,
 * then adding the rounded numbers.
 * @param {string} roundTo - "hundred" | "ten" | "whole" | "tenth"
 */
export function estimateSum(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const roundTo = opts.roundTo || "hundred";

  let a, b, roundedA, roundedB;
  if (roundTo === "hundred") {
    a = randInt(100, 899);
    b = randInt(100, 899);
    roundedA = Math.round(a / 100) * 100;
    roundedB = Math.round(b / 100) * 100;
  } else if (roundTo === "ten") {
    a = randInt(20, 899);
    b = randInt(20, 899);
    roundedA = Math.round(a / 10) * 10;
    roundedB = Math.round(b / 10) * 10;
  } else if (roundTo === "whole") {
    a = parseFloat((Math.random() * 200 + 10).toFixed(1));
    b = parseFloat((Math.random() * 200 + 10).toFixed(1));
    roundedA = Math.round(a);
    roundedB = Math.round(b);
  } else if (roundTo === "tenth") {
    a = parseFloat((Math.random() * 100 + 5).toFixed(2));
    b = parseFloat((Math.random() * 100 + 5).toFixed(2));
    roundedA = Math.round(a * 10) / 10;
    roundedB = Math.round(b * 10) / 10;
  }

  const estimate = roundedA + roundedB;
  const explanation = `Round each addend to the nearest ${roundTo}: ${a} → ${roundedA}, ${b} → ${roundedB}. Then add: ${roundedA} + ${roundedB} = ${estimate}.`;

  if (!mc) {
    return {
      question: `Estimate the sum by rounding each number to the nearest ${roundTo}: ${a} + ${b}`,
      answer: estimate.toString(),
      explanation
    };
  }

  const wrongA = estimate + (roundTo === "hundred" ? 100 : roundTo === "ten" ? 10 : 1);
  const wrongB = estimate - (roundTo === "hundred" ? 100 : roundTo === "ten" ? 10 : 1);
  const wrongC = a + b; // exact answer (not an estimate)
  const choices = shuffleArray([estimate.toString(), wrongA.toString(), wrongB.toString(), wrongC.toString()]);
  return {
    question: `Estimate the sum by rounding each number to the nearest ${roundTo}: ${a} + ${b}`,
    options: choices,
    correct: choices.indexOf(estimate.toString()),
    explanation
  };
}

/* ==========================================================
   SKILL: Estimate difference by rounding each number
   ========================================================== */

export function estimateDifference(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const roundTo = opts.roundTo || "thousand";

  let a, b, roundedA, roundedB;
  if (roundTo === "thousand") {
    a = randInt(2000, 9999);
    b = randInt(1000, a - 500);
    roundedA = Math.round(a / 1000) * 1000;
    roundedB = Math.round(b / 1000) * 1000;
  } else if (roundTo === "hundred") {
    a = randInt(200, 999);
    b = randInt(100, a - 50);
    roundedA = Math.round(a / 100) * 100;
    roundedB = Math.round(b / 100) * 100;
  } else if (roundTo === "whole") {
    a = parseFloat((Math.random() * 200 + 20).toFixed(1));
    b = parseFloat((Math.random() * 100 + 5).toFixed(1));
    roundedA = Math.round(a);
    roundedB = Math.round(b);
  }

  const estimate = roundedA - roundedB;
  const explanation = `Round each number to the nearest ${roundTo}: ${a} → ${roundedA}, ${b} → ${roundedB}. Then subtract: ${roundedA} − ${roundedB} = ${estimate}.`;

  if (!mc) {
    return {
      question: `Estimate the difference by rounding each number to the nearest ${roundTo}: ${a} − ${b}`,
      answer: estimate.toString(),
      explanation
    };
  }

  const wrongA = estimate + (roundTo === "thousand" ? 1000 : roundTo === "hundred" ? 100 : 1);
  const wrongB = estimate - (roundTo === "thousand" ? 1000 : roundTo === "hundred" ? 100 : 1);
  const wrongC = a - b;
  const choices = shuffleArray([estimate.toString(), wrongA.toString(), wrongB.toString(), wrongC.toString()]);
  return {
    question: `Estimate the difference by rounding each number to the nearest ${roundTo}: ${a} − ${b}`,
    options: choices,
    correct: choices.indexOf(estimate.toString()),
    explanation
  };
}

/* ==========================================================
   SKILL: Powers of 10 and exponents
   ========================================================== */

/**
 * Evaluate 10^n, or n × 10^m.
 */
export function powersOf10(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const variant = opts.variant || "evaluate"; // "evaluate" | "multiply" | "identify"

  if (variant === "evaluate") {
    const n = randInt(2, 7);
    const answer = Math.pow(10, n);
    const explanation = `10^${n} means 10 multiplied by itself ${n} times: ${Array(n).fill("10").join(" × ")} = ${formatNumber(answer)}.`;

    if (!mc) {
      return {
        question: `What is 10^${n} in standard form?`,
        answer: formatNumber(answer),
        explanation
      };
    }

    const wrongA = Math.pow(10, n - 1);
    const wrongB = Math.pow(10, n + 1);
    const wrongC = 10 * n;
    const choices = shuffleArray([
      formatNumber(answer),
      formatNumber(wrongA),
      formatNumber(wrongB),
      formatNumber(wrongC)
    ]);
    return {
      question: `What is 10^${n} in standard form?`,
      options: choices,
      correct: choices.indexOf(formatNumber(answer)),
      explanation
    };
  }

  if (variant === "multiply") {
    const base = randInt(2, 9);
    const n = randInt(1, 5);
    const answer = base * Math.pow(10, n);
    const explanation = `${base} × 10^${n} = ${base} followed by ${n} zeros = ${formatNumber(answer)}.`;

    if (!mc) {
      return {
        question: `What is ${base} × 10^${n}?`,
        answer: formatNumber(answer),
        explanation
      };
    }

    const wrongA = base * Math.pow(10, n - 1);
    const wrongB = base * Math.pow(10, n + 1);
    const wrongC = base + Math.pow(10, n);
    const choices = shuffleArray([
      formatNumber(answer),
      formatNumber(wrongA),
      formatNumber(wrongB),
      formatNumber(wrongC)
    ]);
    return {
      question: `What is ${base} × 10^${n}?`,
      options: choices,
      correct: choices.indexOf(formatNumber(answer)),
      explanation
    };
  }

  if (variant === "identify") {
    const n = randInt(3, 6);
    const value = Math.pow(10, n);
    const explanation = `${formatNumber(value)} has ${n} zeros, so it equals 10^${n}.`;

    if (!mc) {
      return {
        question: `Write ${formatNumber(value)} as a power of 10.`,
        answer: `10^${n}`,
        explanation
      };
    }

    const wrongA = `10^${n - 1}`;
    const wrongB = `10^${n + 1}`;
    const wrongC = `${n} × 10`;
    const choices = shuffleArray([`10^${n}`, wrongA, wrongB, wrongC]);
    return {
      question: `Which shows ${formatNumber(value)} as a power of 10?`,
      options: choices,
      correct: choices.indexOf(`10^${n}`),
      explanation
    };
  }
}

/* ==========================================================
   SKILL: Fraction ↔ Decimal
   ========================================================== */

/**
 * Convert between fractions with denominators 10, 100, 1,000
 * and decimals.
 * @param {string} direction - "toDecimal" | "toFraction"
 */
export function fractionDecimal(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const direction = opts.direction || "toDecimal";

  // Denominator
  const denom = pick([10, 100, 1000]);
  const places = denom === 10 ? 1 : denom === 100 ? 2 : 3;
  const numerator = randInt(1, denom - 1);

  if (direction === "toDecimal") {
    const decimalValue = (numerator / denom).toFixed(places);
    const explanation = `${numerator}/${denom} = ${decimalValue}. The denominator tells you how many decimal places: ${denom} → ${places} place${places > 1 ? "s" : ""}.`;

    if (!mc) {
      return {
        question: `Write the fraction ${numerator}/${formatNumber(denom)} as a decimal.`,
        answer: decimalValue,
        explanation
      };
    }

    const wrongA = (numerator / denom / 10).toFixed(places + 1);
    const wrongB = (numerator / denom * 10).toFixed(places);
    const wrongC = numerator.toString();
    const choices = shuffleArray([decimalValue, wrongA, wrongB, wrongC]);
    return {
      question: `Which decimal equals ${numerator}/${formatNumber(denom)}?`,
      options: choices,
      correct: choices.indexOf(decimalValue),
      explanation
    };
  }

  if (direction === "toFraction") {
    const decimalStr = `${numerator}`.padStart(places, "0");
    const decimalValue = parseFloat(`0.${decimalStr}`);
    const answer = `${numerator}/${formatNumber(denom)}`;
    const explanation = `The decimal ${decimalValue} has ${places} decimal place${places > 1 ? "s" : ""}, so the denominator is ${formatNumber(denom)}. The digits after the decimal point become the numerator: ${numerator}.`;

    if (!mc) {
      return {
        question: `Write ${decimalValue} as a fraction.`,
        answer,
        explanation
      };
    }

    const wrongDenom = denom === 10 ? 100 : denom === 100 ? 1000 : 10;
    const wrongA = `${numerator}/${formatNumber(wrongDenom)}`;
    const wrongB = `${numerator * 10}/${formatNumber(denom)}`;
    const wrongC = `${numerator}/${formatNumber(denom * 10)}`;
    const choices = shuffleArray([answer, wrongA, wrongB, wrongC]);
    return {
      question: `Which fraction equals ${decimalValue}?`,
      options: choices,
      correct: choices.indexOf(answer),
      explanation
    };
  }
}

/* ==========================================================
   SKILL: Identify place of a digit in a decimal
   ========================================================== */

/**
 * Example: "In 3.457, which digit is in the hundredths place?"
 */
export function identifyDecimalPlace(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const whole = randInt(0, 99);
  const tenths = randInt(0, 9);
  const hundredths = randInt(0, 9);
  const thousandths = randInt(0, 9);

  const number = `${whole}.${tenths}${hundredths}${thousandths}`;
  const places = ["tenths", "hundredths", "thousandths"];
  const targetIdx = randInt(0, 2);
  const targetPlace = places[targetIdx];
  const targetDigit = [tenths, hundredths, thousandths][targetIdx];

  const explanation = `Starting from the decimal point and moving right: tenths, hundredths, thousandths. So the ${targetPlace} digit in ${number} is ${targetDigit}.`;

  if (!mc) {
    return {
      question: `In ${number}, what digit is in the ${targetPlace} place?`,
      answer: targetDigit.toString(),
      explanation
    };
  }

  const wrongA = (targetDigit + 1) % 10;
  const wrongB = (targetDigit + 2) % 10;
  const wrongC = (targetDigit + 3) % 10;
  const choices = shuffleArray([
    targetDigit.toString(),
    wrongA.toString(),
    wrongB.toString(),
    wrongC.toString()
  ]);
  return {
    question: `In ${number}, what digit is in the ${targetPlace} place?`,
    options: choices,
    correct: choices.indexOf(targetDigit.toString()),
    explanation
  };
}

/* ==========================================================
   Export the shuffle helper so other modules can use it.
   ========================================================== */

export { shuffleArray, formatNumber, randInt, pick };

/* ==========================================================
   SKILL: Estimate products
   Generates a multiplication problem (2-digit × 2-digit or 2-digit × 3-digit)
   and asks for the estimate by rounding.
   ========================================================== */

export function estimateProduct(opts = {}) {
  const mc = opts.multipleChoice !== false;

  // Pick factor sizes
  const aIsThreeDigit = Math.random() < 0.4;
  let a, b, roundedA, roundedB;
  // Reroll when both factors are already round (e.g. 90 × 50): there's
  // nothing to estimate and the exact product would duplicate the estimate.
  do {
    a = aIsThreeDigit ? randInt(100, 999) : randInt(11, 99);
    b = randInt(11, 99);
    // Round each to the leading digit
    roundedA = roundToLeading(a);
    roundedB = roundToLeading(b);
  } while (a === roundedA && b === roundedB);
  const estimate = roundedA * roundedB;

  // Determine if it's an over/under estimate
  const overOrUnder = (roundedA >= a && roundedB >= b) ? "overestimate"
                   : (roundedA <= a && roundedB <= b) ? "underestimate"
                   : "close to actual";

  const explanation = `Round each factor: ${a} → ${roundedA}, ${b} → ${roundedB}. ${roundedA} × ${roundedB} = ${formatNumber(estimate)}. Since both rounded numbers are ${roundedA >= a && roundedB >= b ? "greater" : roundedA <= a && roundedB <= b ? "less" : "close to the originals"}, the estimate is ${overOrUnder}.`;

  if (!mc) {
    return {
      question: `Estimate ${a} × ${b} by rounding each factor.`,
      answer: formatNumber(estimate),
      explanation
    };
  }

  // Distractors
  const wrongA = formatNumber(estimate * 10);
  const wrongB = formatNumber(Math.round(estimate / 10));
  const wrongC = formatNumber(a * b);
  const choices = shuffleArray([formatNumber(estimate), wrongA, wrongB, wrongC]);
  return {
    question: `Estimate ${a} × ${b} by rounding each factor.`,
    options: choices,
    correct: choices.indexOf(formatNumber(estimate)),
    explanation
  };
}

function roundToLeading(n) {
  if (n < 10) return n;
  const digits = n.toString().length;
  const power = Math.pow(10, digits - 1);
  const leading = Math.round(n / power) * power;
  // Round to the nearest "nice" number (end with 0 or 5)
  if (leading % 10 !== 0) {
    return Math.round(leading / 5) * 5;
  }
  return leading;
}

/* ==========================================================
   SKILL: Multiply by 1-digit numbers
   Generates a multiplication problem with a 2, 3, or 4-digit
   factor times a 1-digit factor.
   ========================================================== */

export function multiplyByOneDigit(opts = {}) {
  const mc = opts.multipleChoice !== false;

  // Pick factor sizes with increasing difficulty
  const r = Math.random();
  let a;
  if (r < 0.4) {
    a = randInt(11, 99);        // 2-digit
  } else if (r < 0.8) {
    a = randInt(100, 999);      // 3-digit
  } else {
    a = randInt(1000, 9999);    // 4-digit
  }
  const b = randInt(2, 9);
  const product = a * b;

  const explanation = buildMultiplicationExplanation(a, b, product);

  if (!mc) {
    return {
      question: `Find ${a} × ${b}.`,
      answer: formatNumber(product),
      explanation
    };
  }

  // Distractors: common mistakes
  const wrongA = formatNumber(a * b + 10);
  const wrongB = formatNumber(a * b - 10);
  const wrongC = formatNumber(a * b + 100);
  const choices = shuffleArray([
    formatNumber(product),
    wrongA,
    wrongB,
    wrongC
  ]);
  return {
    question: `Find ${a} × ${b}.`,
    options: choices,
    correct: choices.indexOf(formatNumber(product)),
    explanation
  };
}

function buildMultiplicationExplanation(a, b, product) {
  const aStr = a.toString();
  const digits = aStr.split("").reverse();  // ones first
  const placeNames = ["ones", "tens", "hundreds", "thousands"];

  const steps = [];
  let carry = 0;

  for (let i = 0; i < digits.length; i++) {
    const digit = parseInt(digits[i]);
    const raw = digit * b + carry;
    const record = raw % 10;
    carry = Math.floor(raw / 10);
    steps.push(`• ${b} × ${digit} ${placeNames[i]} = ${raw}${carry > 0 ? ` → record ${record}, carry ${carry}` : ` → record ${record}`}`);
  }
  if (carry > 0) {
    steps.push(`• Final carry: ${carry}`);
  }
  steps.push(`Product: ${formatNumber(product)}`);
  return steps.join("\n");
}

/* ==========================================================
   SKILL: Multiply by 2-digit numbers (with zeros in factors)
   Handles Lesson 3-6: multiply whole numbers where one or
   both factors contain zeros.
   ========================================================== */

export function multiplyWithZeros(opts = {}) {
  const mc = opts.multipleChoice !== false;

  // Pick factor sizes
  const r = Math.random();
  let a, b;

  if (r < 0.35) {
    // 3-digit factor with a zero × 2-digit multiplier
    const zeroPlace = Math.random() < 0.5 ? "tens" : "ones";
    if (zeroPlace === "tens") {
      a = randInt(1, 9) * 100 + randInt(1, 9);
    } else {
      a = randInt(1, 9) * 100 + randInt(1, 9) * 10;
    }
    b = randInt(11, 49);
  } else if (r < 0.7) {
    // 3-digit factor with a zero × 2-digit multiplier (harder)
    a = randInt(101, 909);
    // Force a zero somewhere in a
    const aStr = a.toString();
    if (!aStr.includes("0")) {
      // Replace one middle digit with 0
      const idx = randInt(1, aStr.length - 1);
      a = parseInt(aStr.substring(0, idx) + "0" + aStr.substring(idx + 1)) || a;
    }
    b = randInt(21, 79);
  } else {
    // 4-digit × 2-digit
    a = randInt(1000, 9999);
    b = randInt(11, 99);
  }

  const product = a * b;
  const explanation = buildTwoDigitMultiplicationExplanation(a, b, product);

  if (!mc) {
    return {
      question: `Find ${a} × ${b}.`,
      answer: formatNumber(product),
      explanation
    };
  }

  // Distractors: common mistakes
  const wrongA = formatNumber(a * b + 100);
  const wrongB = formatNumber(a * b - 100);
  const wrongC = formatNumber(a * b + 1000);
  const choices = shuffleArray([
    formatNumber(product),
    wrongA,
    wrongB,
    wrongC
  ]);
  return {
    question: `Find ${a} × ${b}.`,
    options: choices,
    correct: choices.indexOf(formatNumber(product)),
    explanation
  };
}

function buildTwoDigitMultiplicationExplanation(a, b, product) {
  const onesDigit = b % 10;
  const tensDigit = Math.floor(b / 10);

  const partialOnes = a * onesDigit;
  const partialTens = a * tensDigit * 10;

  const steps = [];
  steps.push(`Step 1: Multiply by the ones digit (${onesDigit}).`);
  steps.push(`  ${a} × ${onesDigit} = ${formatNumber(partialOnes)}`);
  steps.push(`Step 2: Multiply by the tens digit (${tensDigit}), remembering to place a 0 in the ones place.`);
  steps.push(`  ${a} × ${tensDigit} = ${formatNumber(a * tensDigit)}, then × 10 = ${formatNumber(partialTens)}`);
  steps.push(`Step 3: Add the partial products.`);
  steps.push(`  ${formatNumber(partialOnes)} + ${formatNumber(partialTens)} = ${formatNumber(product)}`);
  return steps.join("\n");
}

/* ==========================================================
   SKILL: Missing-digit multiplication puzzles
   Given a multiplication equation with one digit blanked
   out, find the missing digit. Example:
     212 × ▢4 = 15,688  →  ▢ = 7  (because 212 × 74 = 15,688)
   ========================================================== */

export function missingDigitMultiply(opts = {}) {
  const mc = opts.multipleChoice !== false;

  // Pick a 3-digit or 4-digit factor and a 2-digit multiplier
  const aIsFourDigit = Math.random() < 0.3;
  const a = aIsFourDigit ? randInt(1000, 3000) : randInt(100, 999);
  const b = randInt(11, 89);

  const product = a * b;

  // Choose which digit to blank out:
  //   "a" = blank a digit inside the 3-digit/4-digit factor
  //   "b" = blank a digit inside the 2-digit multiplier
  const blankMode = Math.random() < 0.6 ? "b" : "a";

  let displayA, displayB, missingDigit, positionDesc, equationStr;

  if (blankMode === "b") {
    // Blank one digit in b (either tens or ones)
    const bStr = b.toString();
    const blankIdx = randInt(0, 1); // 0 = tens, 1 = ones
    missingDigit = parseInt(bStr[blankIdx]);
    positionDesc = blankIdx === 0 ? "tens digit of the multiplier" : "ones digit of the multiplier";

    displayB = bStr.substring(0, blankIdx) + "▢" + bStr.substring(blankIdx + 1);
    displayA = a.toString();
    equationStr = `${displayA} × ${displayB} = ${formatNumber(product)}`;
  } else {
    // Blank one digit inside a
    const aStr = a.toString();
    // Don't blank the leading digit (that would make it a shorter number)
    const blankIdx = randInt(1, aStr.length - 1);
    missingDigit = parseInt(aStr[blankIdx]);
    positionDesc = "digit inside the first factor";

    displayA = aStr.substring(0, blankIdx) + "▢" + aStr.substring(blankIdx + 1);
    displayB = b.toString();
    equationStr = `${displayA} × ${displayB} = ${formatNumber(product)}`;
  }

  const explanation = `The product is ${formatNumber(product)} and one of the factors is ${blankMode === "b" ? a : b}. Divide ${formatNumber(product)} by ${blankMode === "b" ? a : b} to find the other factor, then read off the missing digit. The missing digit is ${missingDigit}.`;

  if (!mc) {
    return {
      question: `The product is ${formatNumber(product)}. Fill in the blank:  ${equationStr}`,
      answer: missingDigit.toString(),
      explanation
    };
  }

  // Distractors: nearby digits
  const wrongs = new Set();
  wrongs.add(String((missingDigit + 1) % 10));
  wrongs.add(String((missingDigit + 2) % 10));
  wrongs.add(String((missingDigit + 5) % 10));
  wrongs.delete(missingDigit.toString());

  const wrongList = [...wrongs].slice(0, 3);
  const choices = shuffleArray([missingDigit.toString(), ...wrongList]);
  const correctIdx = choices.indexOf(missingDigit.toString());

  return {
    question: `The product is ${formatNumber(product)}. What is the missing digit?  ${equationStr}`,
    options: choices,
    correct: correctIdx,
    explanation
  };
}
/* ==========================================================
   SKILLS: Multiply decimals (enVision Topic 4)
   Decimals are kept as scaled integers (value = n / 10^d)
   so answers never pick up floating-point noise.
   ========================================================== */

/** Format n / 10^d without trailing zeros, with commas in the whole part. */
function formatScaled(n, d) {
  const neg = n < 0;
  let s = Math.abs(n).toString().padStart(d + 1, "0");
  let whole = d ? s.slice(0, -d) : s;
  let frac = d ? s.slice(-d) : "";
  frac = frac.replace(/0+$/, "");
  whole = formatNumber(Number(whole));
  return (neg ? "-" : "") + whole + (frac ? "." + frac : "");
}

/** n / 10^d times 10^k, as [n', d'] in lowest terms. */
function shiftScaled(n, d, k) {
  let nn = n, dd = d - k;
  if (dd < 0) { nn = n * Math.pow(10, -dd); dd = 0; }
  while (dd > 0 && nn % 10 === 0) { nn /= 10; dd--; }
  return [nn, dd];
}

/** Random decimal with 1–3 decimal places (as [n, d]). */
function randomDecimal(maxWhole, minPlaces = 1, maxPlaces = 3) {
  const d = randInt(minPlaces, maxPlaces);
  const scale = Math.pow(10, d);
  let n;
  do { n = randInt(1, maxWhole * scale - 1); } while (n % 10 === 0);
  return [n, d];
}

function powerLabel(k) {
  return Math.random() < 0.5 ? formatNumber(Math.pow(10, k)) : `10^${k}`;
}

/**
 * Multiply a decimal by 10, 100, 1,000 or 10,000 (Lesson 4-1).
 * Sometimes asks for the missing exponent instead.
 */
export function multiplyDecimalPowerOf10(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const [n, d] = randomDecimal(pick([1, 10, 100]), 1, 3);
  const k = randInt(1, 4);
  const num = formatScaled(n, d);
  const product = formatScaled(...shiftScaled(n, d, k));

  if (!mc && Math.random() < 0.25) {
    return {
      question: `Find the missing exponent: ${num} × 10^▢ = ${product}`,
      answer: String(k),
      explanation: `The decimal point moved ${k} place${k > 1 ? "s" : ""} to the right, so the exponent is ${k}. ${num} × 10^${k} = ${product}.`
    };
  }

  const label = powerLabel(k);
  const explanation = `${label} has ${k} zero${k > 1 ? "s" : ""} (10^${k}), so move the decimal point ${k} place${k > 1 ? "s" : ""} to the right: ${num} × ${label} = ${product}.`;
  const question = `What is ${num} × ${label}?`;
  if (!mc) return { question, answer: product, explanation };

  const wrong = [
    formatScaled(...shiftScaled(n, d, k - 1)),
    formatScaled(...shiftScaled(n, d, k + 1)),
    formatScaled(...shiftScaled(n, d, -k))
  ];
  const choices = shuffleArray([...new Set([product, ...wrong])]);
  return { question, options: choices, correct: choices.indexOf(product), explanation };
}

/**
 * Estimate a whole number × a decimal by rounding (Lesson 4-2).
 * Whole numbers round to the greatest place; decimals ≥ 1 round to the
 * nearest whole number, decimals < 1 to the nearest tenth.
 */
export function estimateDecimalProduct(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const w = Math.random() < 0.7 ? randInt(11, 99) : randInt(3, 9);
  const small = Math.random() < 0.3;
  // Small decimals stay between 0.15 and 0.94 so they never round to 0.
  let [n, d] = small ? [randInt(15, 94), 2] : randomDecimal(pick([5, 10]), 1, 2);
  if (!small && n < Math.pow(10, d)) n += Math.pow(10, d);   // keep these at 1 or more
  const dec = formatScaled(n, d);

  const wr = w >= 10 ? Math.round(w / 10) * 10 : w;
  let rn, rd, rule;
  if (n >= Math.pow(10, d)) {
    rn = Math.round(n / Math.pow(10, d)); rd = 0; rule = "the nearest whole number";
  } else {
    rn = Math.round(n / Math.pow(10, d - 1)); rd = 1; rule = "the nearest tenth";
  }
  const estimate = formatScaled(wr * rn, rd);
  const rounded = formatScaled(rn, rd);
  const wholeStep = w >= 10 ? `${w} → ${wr} (nearest ten)` : `${w} stays ${w}`;
  const explanation = `${wholeStep}, ${dec} → ${rounded} (${rule}). ${wr} × ${rounded} = ${estimate}.`;
  const question = `Estimate ${w} × ${dec}. Round ${w >= 10 ? `${w} to the nearest ten and ` : ""}${dec} to ${rule}.`;
  if (!mc) return { question, answer: estimate, explanation };

  const exact = formatScaled(w * n, d);
  const wrong = [formatScaled(wr * rn * 10, rd), formatScaled(wr * rn, rd + 1), exact];
  const choices = shuffleArray([...new Set([estimate, ...wrong])]);
  return { question, options: choices, correct: choices.indexOf(estimate), explanation };
}

/** "about 2 × 9 = 18" — rounds to a whole number, or to tenths when the decimal is below 1. */
function estimateCheck(n, d, w) {
  const scale = Math.pow(10, d);
  if (n >= scale) { const r = Math.round(n / scale); return `about ${r} × ${w} = ${r * w}`; }
  const t = Math.max(1, Math.round(n / (scale / 10)));
  return `about ${formatScaled(t, 1)} × ${w} = ${formatScaled(t * w, 1)}`;
}

/**
 * Multiply a decimal (tenths or hundredths) by a 1-digit whole number (Lesson 4-3).
 */
export function multiplyDecimalByWhole(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const [n, d] = randomDecimal(pick([1, 1, 5, 10]), 1, 2);
  const w = randInt(2, 9);
  const dec = formatScaled(n, d);
  const product = formatScaled(w * n, d);
  const placeName = d === 1 ? "tenths" : "hundredths";
  const explanation =
    `Multiply as whole numbers: ${n} × ${w} = ${formatNumber(n * w)}. ` +
    `${dec} has ${d} decimal place${d > 1 ? "s" : ""} (${placeName}), so the product has ${d} too: ${product}. ` +
    `Check with an estimate: ${estimateCheck(n, d, w)}.`;
  const question = Math.random() < 0.5 ? `Find ${dec} × ${w}.` : `Find ${w} × ${dec}.`;
  if (!mc) return { question, answer: product, explanation };

  const wrong = [formatScaled(w * n, d + 1), formatScaled(w * n, Math.max(0, d - 1)), formatScaled(w * n + Math.pow(10, d - 1), d)];
  const choices = shuffleArray([...new Set([product, ...wrong])]);
  return { question, options: choices, correct: choices.indexOf(product), explanation };
}

/** Wrong answers that misplace the decimal point, plus a near miss; always returns 4 distinct options. */
function decimalProductChoices(n, d) {
  const product = formatScaled(n, d);
  const pool = [formatScaled(n, d - 1), formatScaled(n, d + 1), formatScaled(n + 1, d), formatScaled(n + 10, d), formatScaled(n, Math.max(0, d - 2))];
  const choices = [product];
  for (const w of pool) if (choices.length < 4 && !choices.includes(w)) choices.push(w);
  const shuffled = shuffleArray(choices);
  return { options: shuffled, correct: shuffled.indexOf(product) };
}

const PLACE_NAMES = ["ones", "tenths", "hundredths", "thousandths"];

/**
 * Multiply a decimal by a decimal using a hundredths-grid area model (Lesson 4-5).
 * Both factors are tenths; one factor is sometimes greater than 1.
 */
export function multiplyTenthsModel(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const a = Math.random() < 0.3 ? randInt(11, 69) : randInt(1, 9);   // tenths
  let b;
  do { b = randInt(1, 9); } while (a < 10 && b === a && Math.random() < 0.5);
  const fa = formatScaled(a, 1), fb = formatScaled(b, 1);
  const n = a * b;
  const product = formatScaled(n, 2);
  const grid = a < 10
    ? `On a hundredths grid, shade ${a} columns for ${fa} and ${b} rows for ${fb}. The double-shaded area has ${a} × ${b} = ${n} small squares, or ${n} hundredths.`
    : `Think of ${a} tenths × ${b} tenths: ${a} × ${b} = ${n}, and tenths × tenths = hundredths, so it's ${n} hundredths.`;
  const [x, y] = Math.random() < 0.5 ? [fa, fb] : [fb, fa];
  const explanation = `${grid} So ${x} × ${y} = ${product}.` +
    (a < 10 ? " Both factors are less than 1, so the product is less than 1." : "");
  const question = `Find ${x} × ${y}.`;
  if (!mc) return { question, answer: product, explanation };
  return { question, ...decimalProductChoices(n, 2), explanation };
}

/**
 * Multiply two decimals (ones and tenths) using partial products (Lesson 4-6).
 */
export function multiplyDecimalsPartial(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const wa = randInt(1, 9), ta = randInt(1, 9), wb = randInt(1, 9), tb = randInt(1, 9);
  const A = wa * 10 + ta, B = wb * 10 + tb;           // tenths
  const fa = formatScaled(A, 1), fb = formatScaled(B, 1);
  const n = A * B;                                      // hundredths
  const product = formatScaled(n, 2);
  const parts = [
    `${wa} × ${wb} = ${wa * wb}`,
    `${wa} × ${formatScaled(tb, 1)} = ${formatScaled(wa * tb, 1)}`,
    `${formatScaled(ta, 1)} × ${wb} = ${formatScaled(ta * wb, 1)}`,
    `${formatScaled(ta, 1)} × ${formatScaled(tb, 1)} = ${formatScaled(ta * tb, 2)}`
  ];
  const ra = Math.round(A / 10), rb = Math.round(B / 10);
  const explanation = `Estimate: ${fa} is about ${ra} and ${fb} is about ${rb}, so the product is about ${ra * rb}. ` +
    `Partial products: ${parts.join("; ")}. Add them: ${product}. ${product} is close to ${ra * rb}, so the answer is reasonable.`;
  const question = `Find ${fa} × ${fb}.`;
  if (!mc) return { question, answer: product, explanation };
  return { question, ...decimalProductChoices(n, 2), explanation };
}

/**
 * Multiply decimals using properties: multiply as whole numbers, then multiply
 * by the place values (0.1 × 0.01 = 0.001, and so on) (Lesson 4-7).
 */
export function multiplyDecimalsProperties(opts = {}) {
  const mc = opts.multipleChoice !== false;
  let d1, d2;
  do { d1 = randInt(1, 2); d2 = randInt(1, 2); } while (d1 + d2 > 3);
  const pickFactor = d => {
    let n;
    do { n = d === 1 ? randInt(2, 99) : randInt(2, 399); } while (n % 10 === 0);
    return n;
  };
  const n1 = pickFactor(d1), n2 = pickFactor(d2);
  const f1 = formatScaled(n1, d1), f2 = formatScaled(n2, d2);
  const unit = d => (d === 1 ? "0.1" : "0.01");
  const d = d1 + d2;
  const product = formatScaled(n1 * n2, d);
  const explanation = `${f1} × ${f2} = (${n1} × ${n2}) × (${unit(d1)} × ${unit(d2)}) = ${formatNumber(n1 * n2)} × ${formatScaled(1, d)} = ${product}. ` +
    `${PLACE_NAMES[d1].replace(/s$/, "")} × ${PLACE_NAMES[d2].replace(/s$/, "")} = ${PLACE_NAMES[d].replace(/s$/, "")}, so the product has ${d} decimal places.`;
  const question = `Find ${f1} × ${f2}.`;
  if (!mc) return { question, answer: product, explanation };
  return { question, ...decimalProductChoices(n1 * n2, d), explanation };
}

/**
 * Place the decimal point in a product that is shown without one (Topic 4 Review).
 * The second factor is sometimes a whole number. Products never end in 0,
 * so the digits shown always match the written answer.
 */
export function placeDecimalPoint(opts = {}) {
  const mc = opts.multipleChoice !== false;
  let d1, d2, n1, n2;
  do {
    d1 = randInt(1, 2); d2 = randInt(0, 2);
    if (d1 + d2 > 3) continue;
    n1 = d1 === 1 ? randInt(11, 199) : randInt(11, 999);
    n2 = d2 === 0 ? randInt(2, 9) : d2 === 1 ? randInt(2, 99) : randInt(11, 399);
  } while (d1 + d2 > 3 || n1 % 10 === 0 || n2 % 10 === 0 || (n1 * n2) % 10 === 0);
  const f1 = formatScaled(n1, d1), f2 = formatScaled(n2, d2);
  const d = d1 + d2;
  const product = formatScaled(n1 * n2, d);
  const places = (f, k) => `${f} has ${k} decimal place${k === 1 ? "" : "s"}`;
  const explanation = `Count the decimal places in the factors: ${places(f1, d1)} and ${places(f2, d2)}, so the product has ${d1} + ${d2} = ${d}. ` +
    `Start at the right of ${n1 * n2} and move ${d} place${d > 1 ? "s" : ""} left: ${f1} × ${f2} = ${product}.`;
  const question = `The product is shown without a decimal point: ${f1} × ${f2} = ${n1 * n2}. Where does the decimal point go? Write the product.`;
  if (!mc) return { question, answer: product, explanation };

  const shifts = [d - 2, d - 1, d + 1, d + 2].filter(k => k >= 0);
  const choices = [product];
  for (const k of shifts) if (choices.length < 4) choices.push(formatScaled(n1 * n2, k));
  const options = shuffleArray(choices);
  return { question, options, correct: options.indexOf(product), explanation };
}

/** Cents as "12.05" (always 2 decimal places, no $ sign). */
function formatCents(c) {
  return `${formatNumber(Math.floor(c / 100))}.${String(c % 100).padStart(2, "0")}`;
}

const SHOPPERS = ["Patti", "Marcus", "Lena", "Diego", "Priya", "Sam"];
const SHOP_ITEMS = [
  ["a loaf of bread", "muffins", "a bottle of juice"],
  ["a notebook", "pencils", "a glue stick"],
  ["a bag of apples", "bananas", "a carton of milk"],
  ["a ball", "stickers", "a water bottle"]
];

/**
 * Two-step word problems where you write an equation (Lesson 4-8, Model with Math).
 * Either find the change after buying several items, or the total area of a
 * shape made of two rectangles. Money is kept in cents and lengths in tenths.
 */
export function multiStepDecimal(opts = {}) {
  const mc = opts.multipleChoice !== false;

  if (Math.random() < 0.6) {
    const who = pick(SHOPPERS);
    const [one, many, last] = pick(SHOP_ITEMS);
    const p1 = randInt(101, 599), k = randInt(2, 6), each = 5 * randInt(15, 60), p3 = randInt(101, 399);
    const total = p1 + k * each + p3;
    const bill = total < 2000 ? 2000 : 5000;
    const change = bill - total;
    const question = `${who} buys ${one} for $${formatCents(p1)}, ${k} ${many} that cost $${formatCents(each)} each, and ${last} for $${formatCents(p3)}. ` +
      `${who} pays with a $${bill / 100} bill. How much change should ${who} get?` + (mc ? "" : " (Type the dollar amount without the $ sign.)");
    const explanation = `First find the total cost. ${k} × $${formatCents(each)} = $${formatCents(k * each)}. ` +
      `$${formatCents(p1)} + $${formatCents(k * each)} + $${formatCents(p3)} = $${formatCents(total)}. ` +
      `Then subtract from the bill: $${bill / 100}.00 − $${formatCents(total)} = $${formatCents(change)}.`;
    if (!mc) return { question, answer: formatCents(change), explanation };

    const correct = `$${formatCents(change)}`;
    // Forgot to subtract, forgot to multiply, then near misses; always leaves 4 distinct options.
    const pool = [total, bill - (p1 + each + p3), change + each, change + 100, change + 10, change + 1].map(c => `$${formatCents(c)}`);
    const choices = [correct];
    for (const w of pool) if (choices.length < 4 && !choices.includes(w)) choices.push(w);
    const options = shuffleArray(choices);
    return { question, options, correct: options.indexOf(correct), explanation };
  }

  // Area of two rectangles, all sides in tenths → each area in hundredths.
  const side = () => { let n; do { n = randInt(5, 39); } while (n % 10 === 0); return n; };
  const a = side(), b = side(), c = side(), d = side();
  const A1 = a * b, A2 = c * d, sum = A1 + A2;
  const f = n => formatScaled(n, 1);
  const question = `A window is made of two rectangular panes of glass. One pane is ${f(a)} ft by ${f(b)} ft. The other is ${f(c)} ft by ${f(d)} ft. ` +
    `What is the total area of the window, in square feet?`;
  const explanation = `First find the area of each pane: ${f(a)} × ${f(b)} = ${formatScaled(A1, 2)} and ${f(c)} × ${f(d)} = ${formatScaled(A2, 2)}. ` +
    `Then add: ${formatScaled(A1, 2)} + ${formatScaled(A2, 2)} = ${formatScaled(sum, 2)} square feet.`;
  if (!mc) return { question, answer: formatScaled(sum, 2), explanation };
  return { question, ...decimalProductChoices(sum, 2), explanation };
}

/**
 * Estimate a product of two decimals by rounding one to the nearest ten and
 * the other to the nearest hundred (Topic 4 Re-take Review Task Cards).
 * Tenths digits are never 0 and nothing sits exactly halfway, so rounding is never a tie.
 */
export function estimateTensHundreds(opts = {}) {
  const mc = opts.multipleChoice !== false;
  let a, b;                                              // tenths
  do { a = randInt(111, 949); } while (a % 10 === 0);   // 11.1 – 94.9
  do { b = randInt(1501, 9499); } while (b % 10 === 0); // 150.1 – 949.9
  const fa = formatScaled(a, 1), fb = formatScaled(b, 1);
  const ra = Math.round(a / 100) * 10, rb = Math.round(b / 1000) * 100;
  const est = ra * rb;
  const [x, y, rx, ry] = Math.random() < 0.5 ? [fa, fb, ra, rb] : [fb, fa, rb, ra];
  const question = `Estimate ${x} × ${y}. Round to the nearest ten and hundred.`;
  const explanation = `${fa} rounds to ${ra} (nearest ten) and ${fb} rounds to ${formatNumber(rb)} (nearest hundred). ` +
    `${formatNumber(rx)} × ${formatNumber(ry)} = ${formatNumber(est)}. Tip: ${ra / 10} × ${rb / 100} = ${(ra / 10) * (rb / 100)}, then write the 3 zeros.`;
  const answer = formatNumber(est);
  if (!mc) return { question, answer, explanation };
  const choices = shuffleArray([answer, formatNumber(est / 10), formatNumber(est / 100), formatNumber(est * 10)]);
  return { question, options: choices, correct: choices.indexOf(answer), explanation };
}

const TIMES_STORIES = [
  // [question builder, unit]
  (w, x) => [`A truck carries ${w} boxes. Each box weighs ${x} pounds. What is the total weight of the boxes, in pounds?`, "pounds"],
  (w, x) => [`A small bird weighs ${x} ounces. A large bird weighs ${w} times as much. How much does the large bird weigh, in ounces?`, "ounces"],
  (w, x) => [`It takes ${x} minutes to bike around the block once. How many minutes does it take to bike around it ${w} times?`, "minutes"],
  (w, x) => [`A family uses ${x} gallons of water a day for cooking. How many gallons do they use in ${w} days?`, "gallons"],
  (w, x) => [`A puppy weighs ${x} kilograms. A grown dog weighs ${w} times as much. How much does the grown dog weigh, in kilograms?`, "kilograms"]
];

/**
 * Word problem: a 2-digit whole number × a decimal (Topic 4 Re-take Review Task Cards).
 * Decimals are tenths (1.1–9.9) or, with smaller whole numbers, hundredths.
 */
export function multiplyDecimalByTwoDigit(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const hundredths = Math.random() < 0.3;
  let n, d, w;
  if (hundredths) { d = 2; do { n = randInt(101, 999); } while (n % 5 !== 0 || n % 10 === 0); w = randInt(11, 25); }
  else { d = 1; do { n = randInt(11, 99); } while (n % 10 === 0); w = randInt(12, 89); }
  const x = formatScaled(n, d);
  const product = formatScaled(w * n, d);
  const [question, unit] = pick(TIMES_STORIES)(w, x);
  const scale = Math.pow(10, d);
  const rx = Math.round(n / scale), rw = Math.round(w / 10) * 10;
  const explanation = `Estimate: ${x} is about ${rx} and ${w} is about ${rw}, so about ${rx * rw}. ` +
    `Multiply as whole numbers: ${formatNumber(n)} × ${w} = ${formatNumber(n * w)}. ${x} has ${d} decimal place${d > 1 ? "s" : ""}, ` +
    `so the product does too: ${(w * n) % 10 === 0 ? `${formatScaled(Math.floor(w * n / scale), 0)}.${String(w * n % scale).padStart(d, "0")} = ` : ""}${product} ${unit}.`;
  if (!mc) return { question, answer: product, explanation };
  return { question, ...decimalProductChoices(w * n, d), explanation };
}

/* ==========================================================
   Topic 5 (divide whole numbers): Review What You Know
   ========================================================== */

const DIVIDE_STORIES = [
  (dividend, divisor) => `${dividend} people volunteered to help at a fair. They formed ${divisor} equal groups. How many volunteers were in each group?`,
  (dividend, divisor) => `A librarian puts ${dividend} books equally on ${divisor} shelves. How many books go on each shelf?`,
  (dividend, divisor) => `A coach splits ${dividend} players into ${divisor} equal teams. How many players are on each team?`,
  (dividend, divisor) => `${dividend} stickers are shared equally among ${divisor} friends. How many stickers does each friend get?`
];

/**
 * Divide a whole number with no remainder: a basic-fact pattern (630 ÷ 9),
 * a 3-digit number ÷ a 1-digit number (755 ÷ 5), or a story with a
 * 2-digit divisor (132 ÷ 12). Built from the quotient, so it always divides evenly.
 */
export function divideWholeNumbers(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const r = Math.random();
  let divisor, quotient, kind;
  if (r < 0.3) {
    kind = "fact"; divisor = randInt(2, 9); quotient = randInt(2, 9) * 10;
  } else if (r < 0.7) {
    kind = "long"; divisor = randInt(2, 9);
    quotient = randInt(Math.ceil(100 / divisor), Math.floor(999 / divisor));
  } else {
    kind = "story"; divisor = randInt(11, 15); quotient = randInt(6, 25);
  }
  const dividend = divisor * quotient;
  const question = kind === "story"
    ? pick(DIVIDE_STORIES)(formatNumber(dividend), divisor)
    : `Find ${formatNumber(dividend)} ÷ ${divisor}.`;
  let explanation;
  if (kind === "fact") {
    explanation = `Use a basic fact: ${dividend / 10} ÷ ${divisor} = ${quotient / 10}, so ${dividend} ÷ ${divisor} = ${quotient} (${dividend / 10} tens ÷ ${divisor} = ${quotient / 10} tens). ` +
      `Check: ${quotient} × ${divisor} = ${dividend}.`;
  } else {
    explanation = `Think: what times ${divisor} makes ${formatNumber(dividend)}? ${divisor} × ${quotient} = ${formatNumber(dividend)}, so ${formatNumber(dividend)} ÷ ${divisor} = ${quotient}. ` +
      `Check by multiplying: ${quotient} × ${divisor} = ${formatNumber(dividend)}.`;
  }
  const answer = formatNumber(quotient);
  if (!mc) return { question, answer, explanation };
  const wrong = new Set();
  for (const w of [quotient + 1, quotient - 1, quotient * 10, quotient + 10, quotient - 10, dividend - divisor]) {
    if (w > 0 && w !== quotient && wrong.size < 3) wrong.add(formatNumber(w));
  }
  const choices = shuffleArray([answer, ...wrong]);
  return { question, options: choices, correct: choices.indexOf(answer), explanation };
}

/**
 * Division vocabulary: name the dividend, divisor or quotient in an equation.
 * The typed answer is the number.
 */
export function divisionVocab(opts = {}) {
  const mc = opts.multipleChoice !== false;
  let divisor, quotient;
  do { divisor = randInt(2, 12); quotient = randInt(2, 12) * pick([1, 1, 10]); } while (divisor === quotient);
  const dividend = divisor * quotient;
  const term = pick(["dividend", "divisor", "quotient"]);
  const value = term === "dividend" ? dividend : term === "divisor" ? divisor : quotient;
  const eq = `${formatNumber(dividend)} ÷ ${divisor} = ${formatNumber(quotient)}`;
  const question = `In the equation ${eq}, which number is the ${term}?`;
  const explanation = `In ${eq}: the dividend is the number being divided (${formatNumber(dividend)}), ` +
    `the divisor is the number used to divide (${divisor}), and the quotient is the result (${formatNumber(quotient)}). ` +
    `So the ${term} is ${formatNumber(value)}.`;
  const answer = formatNumber(value);
  if (!mc) return { question, answer, explanation };
  const others = [dividend, divisor, quotient].filter(v => v !== value).map(formatNumber);
  const choices = shuffleArray([answer, ...others, formatNumber(dividend + divisor)]);
  return { question, options: choices, correct: choices.indexOf(answer), explanation };
}

/* ==========================================================
   Topic 5, Lesson 5-1: Use Patterns and Mental Math to Divide
   ========================================================== */

const TENS_DIVIDE_STORIES = [
  (dividend, divisor) => `A school spends $${dividend} on ${divisor} new computers. Each computer costs the same amount. How much does each computer cost, in dollars?`,
  (dividend, divisor) => `A carton holds ${dividend} staples in ${divisor} equal packages. How many staples are in each package?`,
  (dividend, divisor) => `A stadium has ${dividend} seats in ${divisor} equal sections. How many seats are in each section?`,
  (dividend, divisor) => `A jet carried ${dividend} passengers on ${divisor} trips. The plane was full every time. How many passengers were on each trip?`
];

/**
 * Divide by a multiple of 10 using a basic fact and place-value patterns
 * (12,000 ÷ 20 → 12 ÷ 2 = 6 → 600). Built from the basic fact, so it always
 * divides evenly. Dividends run from 2 digits up to 81,000.
 */
export function divideMultiplesOf10(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const d = randInt(2, 9);                 // divisor digit → divisor d × 10
  const q = randInt(2, 9);                 // basic-fact quotient
  const zeros = randInt(1, 3);             // zeros after the basic-fact dividend
  const factDividend = d * q;              // e.g. 12 for 12 ÷ 2
  const pow = Math.pow(10, zeros);
  const dividend = factDividend * pow;     // e.g. 12,000
  const divisor = d * 10;                  // e.g. 20
  const quotient = q * pow / 10;           // e.g. 600
  const fD = formatNumber(dividend), fQ = formatNumber(quotient);
  const story = Math.random() < 0.3;
  const question = story
    ? pick(TENS_DIVIDE_STORIES)(fD, divisor)
    : `Use mental math to find ${fD} ÷ ${divisor}.`;
  const explanation = `Basic fact: ${factDividend} ÷ ${d} = ${q}. ` +
    `Think in tens: ${formatNumber(dividend / 10)} tens ÷ ${d} tens = ${fQ}. ` +
    `Check by multiplying: ${fQ} × ${divisor} = ${fD}.`;
  if (!mc) return { question, answer: fQ, explanation };
  const wrong = [];
  for (const w of [quotient * 10, quotient / 10, quotient * 100, quotient + 10, quotient + 1]) {
    if (Number.isInteger(w) && w > 0 && w !== quotient && !wrong.includes(w) && wrong.length < 3) wrong.push(w);
  }
  const choices = shuffleArray([fQ, ...wrong.map(formatNumber)]);
  return { question, options: choices, correct: choices.indexOf(fQ), explanation };
}

/* ==========================================================
   Topic 5, Lesson 5-2: Estimate Quotients with 2-Digit Divisors
   ========================================================== */

const ESTIMATE_QUOTIENT_STORIES = [
  (a, b) => `A trail is ${a} meters long. Shondra walks ${b} meters of the trail each minute. About how many minutes will it take her to walk the trail?`,
  (a, b) => `A scientist counted ${a} eggs in ${b} sea turtle nests. Each nest had about the same number of eggs. About how many eggs were in each nest?`,
  (a, b) => `A farm of ${a} acres is divided into ${b} equal parts. About how many acres are in each part?`,
  (a, b) => `A choir has ${b} days to learn a song with ${a} lines. About how many lines should it learn each day?`
];

/**
 * Estimate a quotient with a 2-digit divisor using compatible numbers
 * (1,976 ÷ 43 → 2,000 ÷ 40 = 50). Built from the compatible numbers, so
 * the intended estimate is clear. The typed version names the compatible
 * numbers so there is only one right answer.
 */
export function estimateQuotientCompatible(opts = {}) {
  const mc = opts.multipleChoice !== false;
  let d, q, s, D, C, divisor, dividend;
  do {
    d = randInt(2, 9); q = randInt(2, 9); s = pick([1, 1, 10]);
    D = d * 10; C = D * q * s;
    divisor = D + pick([-3, -2, -1, 1, 2, 3]);
    const spread = Math.max(1, Math.floor(C * 0.04));
    dividend = C + randInt(-spread, spread);
  } while (dividend === C || dividend < 100);
  const est = q * s;
  const fA = formatNumber(dividend), fC = formatNumber(C), fE = formatNumber(est);
  const story = Math.random() < 0.35;
  const base = story ? pick(ESTIMATE_QUOTIENT_STORIES)(fA, divisor) : `Use compatible numbers to estimate ${fA} ÷ ${divisor}.`;
  const explanation = `Find compatible numbers: ${fA} is close to ${fC} and ${divisor} is close to ${D}. ` +
    `Basic fact: ${d * q} ÷ ${d} = ${q}. Use place-value patterns: ${fC} ÷ ${D} = ${fE}. ` +
    `So ${fA} ÷ ${divisor} is about ${fE}.`;
  if (!mc) {
    return { question: `${base} (Use ${fC} ÷ ${D}.)`, answer: fE, explanation };
  }
  const wrong = [];
  for (const w of [est * 10, est / 10, est * 100, est + 10 * s, est + s]) {
    if (Number.isInteger(w) && w > 0 && w !== est && !wrong.includes(w) && wrong.length < 3) wrong.push(w);
  }
  const answer = `About ${fE}`;
  const choices = shuffleArray([answer, ...wrong.map(w => `About ${formatNumber(w)}`)]);
  return { question: base, options: choices, correct: choices.indexOf(answer), explanation };
}

/* ==========================================================
   Topic 5, Lesson 5-3 and the study guide: divide by a 2-digit divisor
   ========================================================== */

const TWO_DIGIT_DIVIDE_STORIES = [
  (a, b) => `Hal has ${a} cans of soup to put equally on ${b} shelves. How many cans go on each shelf?`,
  (a, b) => `A rectangular poster has an area of ${a} square centimeters. Its width is ${b} centimeters. How long is the poster, in centimeters?`,
  (a, b) => `Astronauts spent ${a} minutes installing ${b} tiles. Each tile took the same time. How many minutes did each tile take?`,
  (a, b) => `A ${a}-yard road is divided into ${b} parts of equal length. How many yards long is each part?`
];

/** Partial-quotient steps: divisor × part, then subtract, for hundreds, tens and ones. */
function partialQuotientSteps(dividend, divisor, quotient) {
  const h = Math.floor(quotient / 100) * 100;
  const t = Math.floor((quotient % 100) / 10) * 10;
  const o = quotient % 10;
  const parts = [];
  const used = [];
  let left = dividend;
  for (const p of [h, t, o]) {
    if (p === 0) continue;
    const prod = divisor * p;
    parts.push(`${divisor} × ${formatNumber(p)} = ${formatNumber(prod)}, and ${formatNumber(left)} − ${formatNumber(prod)} = ${formatNumber(left - prod)}`);
    used.push(formatNumber(p));
    left -= prod;
  }
  return `${parts.join(". ")}. Add the parts: ${used.join(" + ")} = ${formatNumber(quotient)}.`;
}

/**
 * Divide by a 2-digit divisor with no remainder.
 * size "small" (default): 3-digit dividend, 2-digit quotient (Lesson 5-3,
 * area model). size "large": 4-digit dividend, 3-digit quotient
 * (Topic 5 study guide, e.g. 4,944 ÷ 12).
 */
export function divideByTwoDigit(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const large = opts.size === "large";
  let divisor, quotient, dividend;
  do {
    if (large) { divisor = randInt(11, 49); quotient = randInt(100, 999); }
    else { divisor = randInt(11, 29); quotient = randInt(11, 39); }
    dividend = divisor * quotient;
  } while (large ? (dividend < 1000 || dividend > 9999) : (dividend > 999 || quotient % 10 === 0));
  const fA = formatNumber(dividend), fQ = formatNumber(quotient);
  const story = !large && Math.random() < 0.3;
  const question = story ? pick(TWO_DIGIT_DIVIDE_STORIES)(fA, divisor) : `Find ${fA} ÷ ${divisor}.`;
  const explanation = `Use partial quotients (like the area model): ${partialQuotientSteps(dividend, divisor, quotient)} ` +
    `Check: ${fQ} × ${divisor} = ${fA}.`;
  if (!mc) return { question, answer: fQ, explanation };
  const wrong = [];
  for (const w of [quotient + 1, quotient - 1, quotient * 10, quotient + 10, quotient - 10]) {
    if (w > 0 && w !== quotient && !wrong.includes(w) && wrong.length < 3) wrong.push(w);
  }
  const choices = shuffleArray([fQ, ...wrong.map(formatNumber)]);
  return { question, options: choices, correct: choices.indexOf(fQ), explanation };
}

/**
 * Long-division steps for dividend ÷ divisor (1-digit divisor): returns the
 * leading note (when the first digit is too small) and one
 * "divide, multiply, subtract" step per digit, plus the final remainder.
 */
function longDivisionSteps(dividend, divisor) {
  const digits = String(dividend).split("").map(Number);
  const steps = [];
  let rem = 0, started = false, note = "";
  for (let i = 0; i < digits.length; i++) {
    const cur = rem * 10 + digits[i];
    const qd = Math.floor(cur / divisor);
    if (!started && qd === 0 && i < digits.length - 1) {
      note = `${cur} is less than ${divisor}, so start with the first two digits. `;
      rem = cur;
      continue;
    }
    started = true;
    steps.push(`${cur} ÷ ${divisor} = ${qd}, ${qd} × ${divisor} = ${qd * divisor}, ${cur} − ${qd * divisor} = ${cur - qd * divisor}`);
    rem = cur - qd * divisor;
  }
  return { note, steps, remainder: rem };
}

/**
 * Long division ÷ a 1-digit number, no remainder.
 * digits 3 (default): 3-digit dividend (Homework 11-16, HW 12.2 page 1).
 * digits 4: 4-digit dividend (HW 12.2 page 2, e.g. 7,266 ÷ 7 = 1,038).
 * The explanation walks through divide, multiply, subtract, bring down.
 */
export function longDivision1Digit(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const big = opts.digits === 4;
  const lo = big ? 1000 : 100, hi = big ? 9999 : 999;
  const divisor = randInt(2, 9);
  const quotient = randInt(Math.ceil(lo / divisor), Math.floor(hi / divisor));
  const dividend = divisor * quotient;
  const { note, steps } = longDivisionSteps(dividend, divisor);
  const fA = formatNumber(dividend), fQ = formatNumber(quotient);
  const question = `Use long division to find ${fA} ÷ ${divisor}.`;
  const explanation = `Divide, multiply, subtract, bring down. ${note}${steps.join(". Bring down the next digit: ")}. ` +
    `So ${fA} ÷ ${divisor} = ${fQ}. Check: ${fQ} × ${divisor} = ${fA}.`;
  const answer = fQ;
  if (!mc) return { question, answer, explanation };
  const wrong = [];
  for (const w of [quotient + 1, quotient - 1, quotient + 10, quotient - 10, quotient * 10]) {
    if (w > 0 && w !== quotient && !wrong.includes(w) && wrong.length < 3) wrong.push(w);
  }
  const choices = shuffleArray([answer, ...wrong.map(formatNumber)]);
  return { question, options: choices, correct: choices.indexOf(answer), explanation };
}

/**
 * Long division ÷ a 1-digit number WITH a remainder (HW 12.3).
 * size "small" (default): 2-digit dividend (within 1–100, e.g. 98 ÷ 5 = 19 R3).
 * size "large": 3-digit dividend (within 1–1,000, e.g. 647 ÷ 4 = 161 R3).
 * Multiple choice answers look like "19 R3". The typed version asks for ONE
 * number (the quotient or the remainder), because the answer checker compares
 * numbers with parseFloat and would accept "19" for "19 R3".
 */
export function longDivisionRemainder(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const large = opts.size === "large";
  let divisor, dividend, quotient, r;
  do {
    divisor = randInt(2, 9);
    dividend = large ? randInt(100, 999) : randInt(11, 99);
    quotient = Math.floor(dividend / divisor);
    r = dividend % divisor;
  } while (r === 0 || quotient < 2);
  const { note, steps } = longDivisionSteps(dividend, divisor);
  const full = `${quotient} R${r}`;
  const explanation = `Divide, multiply, subtract, bring down. ${note}${steps.join(". Bring down the next digit: ")}. ` +
    `There are no more digits to bring down, and ${r} is less than ${divisor}, so ${r} is the remainder. ` +
    `${dividend} ÷ ${divisor} = ${full}. Check: ${quotient} × ${divisor} = ${quotient * divisor}, and ${quotient * divisor} + ${r} = ${dividend}.`;
  if (!mc) {
    const askRem = Math.random() < 0.4;
    return askRem
      ? { question: `Use long division to find ${dividend} ÷ ${divisor}. What is the remainder?`, answer: String(r), explanation }
      : { question: `Use long division to find ${dividend} ÷ ${divisor}. What is the quotient? (Don't include the remainder.)`, answer: String(quotient), explanation };
  }
  const cands = [
    `${quotient} R${r + 1}`, `${quotient + 1} R${r}`, `${quotient - 1} R${r}`,
    `${quotient}`, `${quotient + 1}`, `${quotient} R${divisor - r}`
  ];
  const wrong = [];
  for (const w of cands) {
    if (w !== full && !w.startsWith("0") && !w.endsWith(" R0") && !wrong.includes(w) && wrong.length < 3) wrong.push(w);
  }
  const choices = shuffleArray([full, ...wrong]);
  return { question: `Use long division to find ${dividend} ÷ ${divisor}.`, options: choices, correct: choices.indexOf(full), explanation };
}

/* ==========================================================
   Topic 5 test study guide: remainders
   ========================================================== */

/**
 * Interpret a remainder in a story: how many full groups, how many are
 * left over (Topic 5 study guide: 218 trains in boxes of 20), or how
 * many groups are needed for ALL of them (623 students, buses of 43).
 * The typed answer is always a single whole number.
 */
export function interpretRemainder(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const size = randInt(11, 48);
  const q = randInt(5, 30);
  const r = randInt(1, size - 1);
  const n = size * q + r;
  const fN = formatNumber(n);
  const kind = pick(["full", "left", "all"]);
  const div = `${fN} ÷ ${size} = ${q} R${r}`;
  let question, ans, explanation, cands;
  if (kind === "full") {
    question = `A factory makes ${fN} toy trains. Each box holds ${size} trains. How many boxes can be completely filled?`;
    ans = q;
    explanation = `${div}. The quotient, ${q}, is the number of full boxes. The ${r} trains left over are not enough to fill another box.`;
    cands = [q + 1, r, q - 1, q + 2, q + 3];
  } else if (kind === "left") {
    question = `A bakery has ${fN} muffins. It packs them in boxes of ${size}. After filling as many boxes as it can, how many muffins are left over?`;
    ans = r;
    explanation = `${div}. ${q} full boxes use ${q} × ${size} = ${formatNumber(q * size)} muffins. ${fN} − ${formatNumber(q * size)} = ${r} left over (the remainder).`;
    cands = [q, r + 1, size - r, q + 1, r - 1, r + 2];
  } else {
    question = `There are ${fN} students going on a field trip. Each bus holds ${size} students. How many buses are needed to take ALL the students?`;
    ans = q + 1;
    explanation = `${div}. ${q} buses carry ${formatNumber(q * size)} students, but ${r} students are still left, so one more bus is needed: ${q + 1} buses.`;
    cands = [q, q + 2, r, q - 1];
  }
  const answer = String(ans);
  if (!mc) return { question, answer, explanation };
  const wrong = [];
  for (const w of cands) {
    if (w > 0 && w !== ans && !wrong.includes(w) && wrong.length < 3) wrong.push(w);
  }
  const choices = shuffleArray([answer, ...wrong.map(String)]);
  return { question, options: choices, correct: choices.indexOf(answer), explanation };
}

/* ==========================================================
   Basic division facts (HW 12.1 "Basic Division Facts" worksheet)
   ========================================================== */

/**
 * Basic division facts and 2-digit ÷ 1-digit with no remainder.
 * "fact": divisor 2–12, quotient 2–12 (e.g. 108 ÷ 12, 77 ÷ 11).
 * "twoDigit": 2-digit dividend ÷ 1-digit divisor, quotient ≥ 11
 * (e.g. 95 ÷ 5, 78 ÷ 3). The typed answer is the quotient.
 */
export function basicDivisionFacts(opts = {}) {
  const mc = opts.multipleChoice !== false;
  let divisor, quotient, kind;
  if (Math.random() < 0.6) {
    kind = "fact"; divisor = randInt(2, 12); quotient = randInt(2, 12);
  } else {
    kind = "twoDigit"; divisor = randInt(2, 9);
    quotient = randInt(11, Math.floor(99 / divisor));
  }
  const dividend = divisor * quotient;
  const question = `Find the quotient: ${dividend} ÷ ${divisor}.`;
  let explanation;
  if (kind === "fact") {
    explanation = `Think of the multiplication fact: ${divisor} × ${quotient} = ${dividend}, so ${dividend} ÷ ${divisor} = ${quotient}.`;
  } else {
    const tens = Math.floor(dividend / 10);
    const tensQ = Math.floor(tens / divisor);
    const rem = tens - tensQ * divisor;
    const next = rem * 10 + (dividend % 10);
    explanation = `Long division: ${tens} ÷ ${divisor} = ${tensQ}, ${tensQ} × ${divisor} = ${tensQ * divisor}, ` +
      `${tens} − ${tensQ * divisor} = ${rem}. Bring down the ${dividend % 10} → ${next}. ` +
      `${next} ÷ ${divisor} = ${next / divisor}. So ${dividend} ÷ ${divisor} = ${quotient}. Check: ${quotient} × ${divisor} = ${dividend}.`;
  }
  const answer = String(quotient);
  if (!mc) return { question, answer, explanation };
  const wrong = [];
  for (const w of [quotient + 1, quotient - 1, quotient + 2, quotient - 2, quotient * 10]) {
    if (w > 0 && w !== quotient && !wrong.includes(w) && wrong.length < 3) wrong.push(w);
  }
  const choices = shuffleArray([answer, ...wrong.map(String)]);
  return { question, options: choices, correct: choices.indexOf(answer), explanation };
}

/* ==========================================================
   SKILLS: Divide decimals (enVision Topic 6)
   ========================================================== */

/**
 * Divide a whole number or decimal by 10^0 … 10^4 (Lesson 6-1).
 * Uses scaled integers (formatScaled/shiftScaled) so there's no float noise.
 * Typed-answer mode sometimes asks for the missing exponent instead.
 */
export function divideDecimalPowerOf10(opts = {}) {
  const mc = opts.multipleChoice !== false;
  let n, d;
  if (Math.random() < 0.5) {
    // whole number, sometimes ending in zeros (2,500, 8,020, 150)
    n = randInt(1, 99) * pick([1, 10, 100]);
    if (Math.random() < 0.3) n = randInt(101, 9999);
    d = 0;
  } else {
    [n, d] = randomDecimal(pick([10, 100, 1000]), 1, 2);
  }
  // Keep quotients to 4 decimal places at most, like the homework (0.0027).
  let k;
  do { k = Math.random() < 0.08 ? 0 : randInt(1, 4); } while (shiftScaled(n, d, -k)[1] > 4);
  const num = formatScaled(n, d);
  const quotient = formatScaled(...shiftScaled(n, d, -k));

  if (!mc && k > 0 && Math.random() < 0.25) {
    return {
      question: `Find the missing exponent: ${num} ÷ 10^▢ = ${quotient}`,
      answer: String(k),
      explanation: `The decimal point moved ${k} place${k > 1 ? "s" : ""} to the left, so the exponent is ${k}. ${num} ÷ 10^${k} = ${quotient}.`
    };
  }

  const label = k === 0 ? "10^0" : powerLabel(k);
  const question = `What is ${num} ÷ ${label}?`;
  const explanation = k === 0
    ? `10^0 = 1, and any number divided by 1 stays the same: ${num} ÷ 10^0 = ${quotient}.`
    : `${label === `10^${k}` ? `10^${k} = ${formatNumber(Math.pow(10, k))}. ` : ""}` +
      `Dividing by ${formatNumber(Math.pow(10, k))} moves the decimal point ${k} place${k > 1 ? "s" : ""} to the left` +
      `${d === 0 ? ` (a whole number's decimal point is at the end: ${num}.)` : ""}. ` +
      `Insert zeros if you need to. ${num} ÷ ${label} = ${quotient}.`;
  if (!mc) return { question, answer: quotient, explanation };

  const shifts = k === 0 ? [-1, 1, -2, 2] : [-(k - 1), -(k + 1), k, -(k + 2), -(k - 2), k + 1];
  const opts4 = [quotient];
  for (const s of shifts) {
    const sh = shiftScaled(n, d, s);
    if (sh[1] > 5) continue;
    const w = formatScaled(...sh);
    if (!opts4.includes(w) && opts4.length < 4) opts4.push(w);
  }
  const choices = shuffleArray(opts4);
  return { question, options: choices, correct: choices.indexOf(quotient), explanation };
}

const DECIMAL_QUOTIENT_STORIES = [
  (a, b) => `A board is ${a} centimeters long. It is cut into ${b} equal pieces. About how long is each piece?`,
  (a, b) => `A hiking trail is ${a} kilometers long. Ana hikes it in ${b} equal parts. About how long is each part?`,
  (a, b) => `A ribbon is ${a} inches long. Mia cuts it into ${b} equal pieces. About how long is each piece?`,
  (a, b) => `A team of ${b} runners ran ${a} miles in a relay. Each ran the same distance. About how far did each runner go?`
];

/** Random decimal near `whole` (whole*100 + offset, 1 or 2 places), formatted. */
function decimalNear(whole, maxOff) {
  const places = pick([1, 2]);
  let off;
  do {
    off = randInt(-maxOff, maxOff);
    if (places === 1) off = Math.trunc(off / 10) * 10; // trunc keeps |off| ≤ maxOff (never x.5)
  } while (off === 0 || whole * 100 + off <= 0);
  return formatScaled(...shiftScaled(whole * 100 + off, 2, 0));
}

/**
 * Estimate a decimal quotient (Lesson 6-2), two ways:
 *  - rounding: round both numbers to the nearest whole number, then divide
 *    (28.4 ÷ 9.5 → 28 ÷ 10 = 2.8). Rounded divisors are 2, 4, 5, 8 or 10
 *    so the quotient always ends (at most 3 decimal places).
 *  - compatible numbers: built from a basic fact (28.4 ÷ 9.5 → 27 ÷ 9 = 3).
 *    The typed version names the compatible numbers so there's one answer.
 * Scaled integers throughout, so there's no float noise.
 */
export function estimateDecimalQuotient(opts = {}) {
  const mc = opts.multipleChoice !== false;
  const mode = opts.mode || (Math.random() < 0.5 ? "rounding" : "compatible");

  if (mode === "rounding") {
    const R = pick([2, 4, 5, 8, 10]);
    const W = randInt(R + 1, R * 12);
    const dividend = decimalNear(W, 49);           // rounds to W
    const divisor = decimalNear(R, 40);            // rounds to R
    const q3 = (W * 1000) / R;                     // exact: R divides 1000
    const est = formatScaled(...shiftScaled(q3, 3, 0));
    const question = `Estimate ${dividend} ÷ ${divisor} by rounding each number to the nearest whole number.`;
    const explanation = `Round ${dividend} to ${W} and ${divisor} to ${R}. Then divide: ${W} ÷ ${R} = ${est}.`;
    if (!mc) return { question, answer: est, explanation };
    const opts4 = [est];
    for (const [n, d] of [shiftScaled(q3, 3, 1), shiftScaled(q3, 3, -1), shiftScaled(q3 + 1000, 3, 0), shiftScaled(q3 + 1000, 3, 1)]) {
      const w = formatScaled(n, d);
      if (d <= 4 && !opts4.includes(w) && opts4.length < 4) opts4.push(w);
    }
    const choices = shuffleArray(opts4);
    return { question, options: choices, correct: choices.indexOf(est), explanation };
  }

  // compatible numbers
  const story = Math.random() < 0.35;
  const d = story ? randInt(3, 9) : pick([3, 4, 5, 6, 7, 8, 9, 11, 12]);
  const q = randInt(2, 12);
  const s = pick([1, 1, 10]);
  const C = d * q * s;
  const dividend = decimalNear(C, Math.max(10, Math.floor(d * s * 100 * 0.3)));
  const divisor = story || Math.random() < 0.3 ? String(d) : decimalNear(d, 40);
  const est = q * s;
  const fC = formatNumber(C), fE = formatNumber(est);
  const base = story
    ? pick(DECIMAL_QUOTIENT_STORIES)(dividend, d)
    : `Use compatible numbers to estimate ${dividend} ÷ ${divisor}.`;
  const divisorNote = divisor === String(d) ? "" : ` and ${divisor} is close to ${d}`;
  const explanation = `Find compatible numbers that are easy to divide: ${dividend} is close to ${fC}${divisorNote}. ` +
    `${fC} ÷ ${d} = ${fE}. So ${dividend} ÷ ${divisor} is about ${fE}.`;
  if (!mc) return { question: `${base} (Use ${fC} ÷ ${d}.)`, answer: fE, explanation };
  const wrong = [];
  // Place-value distractors only: a nearby whole number could also come from
  // a different (still sensible) pair of compatible numbers.
  for (const w of [est * 10, est / 10, est * 100, est * 1000]) {
    if (Number.isInteger(w) && w > 0 && w !== est && !wrong.includes(w) && wrong.length < 3) wrong.push(w);
  }
  const answer = `About ${fE}`;
  const choices = shuffleArray([answer, ...wrong.map(w => `About ${formatNumber(w)}`)]);
  return { question: base, options: choices, correct: choices.indexOf(answer), explanation };
}

const DECIMAL_SHARE_STORIES = [
  (a, b) => `A ribbon is ${a} meters long. It is cut into ${b} equal pieces. How long is each piece, in meters?`,
  (a, b) => `${b} friends share ${a} pounds of trail mix equally. How many pounds does each friend get?`,
  (a, b) => `A runner ran ${a} miles in ${b} days, the same distance each day. How many miles did she run each day?`,
  (a, b) => `${a} liters of juice are poured equally into ${b} pitchers. How many liters are in each pitcher?`
];

/**
 * Divide a decimal by a whole number (Lesson 6-3 and the 12/9 homework).
 * Mostly 1-digit divisors (6.36 ÷ 3); sometimes 2-digit ones like the
 * homework (11.242 ÷ 22). The quotient is built first, so it always ends
 * (at most 3 decimal places). Sometimes the dividend needs zeros written
 * at the end (9.4 ÷ 4 → 9.40 ÷ 4 = 2.35). Scaled integers, no float noise.
 */
export function divideDecimalByWhole(opts = {}) {
  const mc = opts.multipleChoice !== false;
  // opts.oneDigit: only 1-digit divisors (Topic 6 quiz review).
  const twoDigit = !opts.oneDigit && Math.random() < 0.3;
  let w, qn, qd, dn, dd;
  do {
    w = twoDigit ? randInt(11, 99) : randInt(2, 9);
    qd = twoDigit ? pick([2, 3, 3]) : pick([1, 2, 2, 3]);
    const scale = Math.pow(10, qd);
    const maxQ = Math.floor((100 * scale - 1) / w);    // dividend stays under 100
    qn = randInt(Math.max(2, Math.floor(scale / 50)), maxQ);
    [dn, dd] = shiftScaled(qn * w, qd, 0);
  } while (qn % 10 === 0 || dd === 0);

  const dividend = formatScaled(dn, dd);
  const quotient = formatScaled(qn, qd);
  const padded = qd > dd ? dividend + "0".repeat(qd - dd) : dividend;
  const zeroNote = qd > dd
    ? `You run out of digits, so write ${qd - dd === 1 ? "a zero" : "zeros"} at the end: ${dividend} = ${padded}. `
    : "";
  const explanation =
    zeroNote +
    `Divide as whole numbers: ${formatNumber(qn * w)} ÷ ${w} = ${formatNumber(qn)}. ` +
    `${padded} has ${qd} decimal place${qd > 1 ? "s" : ""}, so the quotient has ${qd} too: ${quotient}. ` +
    `Check by multiplying: ${quotient} × ${w} = ${dividend}.`;

  const question = !twoDigit && Math.random() < 0.3
    ? pick(DECIMAL_SHARE_STORIES)(dividend, w)
    : `Find ${dividend} ÷ ${w}.`;
  if (!mc) return { question, answer: quotient, explanation };
  const { options, correct } = decimalProductChoices(qn, qd);
  return { question, options, correct, explanation };
}
