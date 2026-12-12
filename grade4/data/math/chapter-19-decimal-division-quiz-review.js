/* ==========================================================
   Math Chapter 19 — Decimal Division Quiz Review
   A quiz review for enVision Topic 6 Lessons 6-1 to 6-3, from the
   Decimal Quiz Review slides (12/10): dividing by 10, 100, 1,000 and
   powers of 10, estimating with compatible numbers, dividing a
   decimal by a 1-digit whole number, and word problems.
   Reuses the Chapter 18 generators (estimateDecimalQuotient in
   "compatible" mode; divideDecimalByWhole with oneDigit: true).
   ========================================================== */

export const chapter = {
  id: "chapter-19-decimal-division-quiz-review",
  name: "Decimal Division Quiz Review",
  shortName: "Decimal ÷ Review",

  /* ==========================================================
     STUDY GUIDE — a condensed cheat sheet
     ========================================================== */
  studyGuideHtml: `
    <h2>🎯 Decimal Division Quiz Review</h2>
    <p>This chapter gets you ready for the <strong>decimal division quiz</strong>. It follows the class review slides: dividing by 10, 100 and 1,000 (and powers of 10), estimating with compatible numbers, dividing a decimal by a 1-digit number, and word problems. <strong>Math habit:</strong> estimate first, then solve, then check that your answer makes sense.</p>

    <div class="study-guide">
      <div class="sg-row">
        <span class="sg-label">Divide by 10, 100, 1,000 ⬅️</span>
        <div class="sg-def" style="background:#E8F8F5; border-left-color: var(--accent-green);">
          • ÷ 10 → the decimal point moves <strong>1 place LEFT</strong>: 6.4 ÷ 10 = <strong>0.64</strong><br>
          • ÷ 100 → <strong>2 places LEFT</strong>: 6.4 ÷ 100 = <strong>0.064</strong><br>
          • ÷ 1,000 → <strong>3 places LEFT</strong>: 6.4 ÷ 1,000 = <strong>0.0064</strong><br><br>
          Add <strong>placeholder zeros</strong> when you run out of digits. Dividing by 10, 100 or 1,000 makes the value <strong>smaller</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Powers of 10 🔟</span>
        <div class="sg-def">
          <strong>10¹ = 10 &nbsp; 10² = 100 &nbsp; 10³ = 1,000</strong><br>
          The exponent tells you how many places to move left.<br>
          • 936 ÷ 10² → 2 places left → <strong>9.36</strong><br>
          • 5.8 ÷ 10³ → 3 places left → <strong>0.0058</strong>
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Estimate with Compatible Numbers 🤝</span>
        <div class="sg-def">
          <strong>Compatible numbers</strong> are close to the real numbers and easy to divide.<br>
          • 7.8 ÷ 4 ≈ <strong>8 ÷ 4 = 2</strong><br>
          • 19.6 ÷ 5 ≈ <strong>20 ÷ 5 = 4</strong><br><br>
          Ask yourself: <em>What whole-number division fact is close to this problem?</em><br>
          An estimate is not the exact answer. It helps you predict a reasonable quotient.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Divide a Decimal by a 1-Digit Number ✍️</span>
        <div class="sg-def">
          <strong>8.4 ÷ 4</strong><br>
          • Estimate first: 8 ÷ 4 = 2, so the answer should be near 2.<br>
          • Divide • multiply • subtract • bring down • repeat.<br>
          • Keep place value lined up, and bring the decimal point <strong>straight up</strong> into the quotient.<br>
          • Answer: <strong>2.1</strong>. Check by multiplying: 2.1 × 4 = 8.4 ✅
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Word Problems 📝</span>
        <div class="sg-def" style="background:#FFF9C4;">
          • <strong>36.5 liters</strong> poured equally into <strong>10</strong> containers: 36.5 ÷ 10 = <strong>3.65 L</strong> each<br>
          • A <strong>29.4-meter</strong> ribbon cut into <strong>6</strong> equal pieces: 30 ÷ 6 ≈ <strong>5 meters</strong> each (5 m is reasonable, 50 m is not)<br>
          • <strong>18.6 meters</strong> of string shared by <strong>3</strong> groups: estimate about 6 m, exact 18.6 ÷ 3 = <strong>6.2 meters</strong><br><br>
          Write an equation, and always answer <strong>with units</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Math Talk Words 📚</span>
        <div class="sg-def">
          In <strong>18.6 ÷ 3 = 6.2</strong>: 18.6 is the <strong>dividend</strong>, 3 is the <strong>divisor</strong>, and 6.2 is the <strong>quotient</strong>.<br>
          Use an <strong>estimate</strong> and <strong>place value</strong> to explain your thinking.
        </div>
      </div>
    </div>

    <div class="highlight">
      <strong>Common Mistake:</strong> Putting the decimal point in the wrong place. If you get 31.2 ÷ 4 = 78, estimate: 32 ÷ 4 = 8. The answer must be near 8, so it's <strong>7.8</strong>, not 78. Estimating catches decimal-point mistakes!
    </div>

    <div class="fun-fact">
      <span>💡</span>
      <div><strong>Einstein Wonders:</strong> 6.4 ÷ 10 = 0.64, 6.4 ÷ 100 = 0.064, 6.4 ÷ 1,000 = 0.0064. The digits 6 and 4 never change. Only the decimal point moves, one more place left each time!</div>
    </div>
  `,

  miniCheck: [
    {
      question: "What is 57.3 ÷ 10?",
      options: ["5.73", "0.573", "573", "57.3"],
      correct: 0,
      explanation: "Dividing by 10 moves the decimal point 1 place left: 57.3 → 5.73."
    },
    {
      question: "What is 7.25 ÷ 10²?",
      options: ["0.0725", "0.725", "725", "0.00725"],
      correct: 0,
      explanation: "10² = 100, so move the decimal point 2 places left. Add a placeholder zero: 7.25 → 0.0725."
    },
    {
      question: "Which compatible numbers give the best estimate of 23.7 ÷ 6?",
      options: ["24 ÷ 6 = 4", "30 ÷ 6 = 5", "18 ÷ 6 = 3", "240 ÷ 6 = 40"],
      correct: 0,
      explanation: "23.7 is very close to 24, and 24 ÷ 6 = 4 is a basic fact. So 23.7 ÷ 6 is about 4."
    },
    {
      question: "What is 9.6 ÷ 4?",
      options: ["2.4", "24", "0.24", "2.04"],
      correct: 0,
      explanation: "Estimate: 8 ÷ 4 = 2, so the answer is near 2. 96 ÷ 4 = 24, and the decimal point goes straight up: 2.4. Check: 2.4 × 4 = 9.6."
    },
    {
      question: "A 14.5-meter rope is cut into 5 equal pieces. How long is each piece?",
      options: ["2.9 meters", "29 meters", "0.29 meters", "3.9 meters"],
      correct: 0,
      explanation: "14.5 ÷ 5: estimate 15 ÷ 5 = 3. 145 ÷ 5 = 29, so the quotient is 2.9 meters. Check: 2.9 × 5 = 14.5."
    }
  ],

  chapterQuiz: [
    // ---- Dividing by powers of 10 ----
    {
      question: "What is 52.8 ÷ 10?",
      options: ["5.28", "0.528", "528", "52.08"],
      correct: 0,
      explanation: "Dividing by 10 moves the decimal point 1 place left: 52.8 → 5.28."
    },
    {
      question: "What is 3.46 ÷ 100?",
      options: ["0.0346", "0.346", "346", "0.00346"],
      correct: 0,
      explanation: "Dividing by 100 moves the decimal point 2 places left. Add a placeholder zero: 3.46 → 0.0346."
    },
    {
      question: "What is 724 ÷ 1,000?",
      options: ["0.724", "7.24", "72.4", "724,000"],
      correct: 0,
      explanation: "724 has a hidden decimal point at the end (724.). Move it 3 places left: 0.724."
    },
    {
      question: "What is 8.1 ÷ 10³?",
      options: ["0.0081", "0.081", "0.81", "8,100"],
      correct: 0,
      explanation: "10³ = 1,000, so move the decimal point 3 places left. Add placeholder zeros: 8.1 → 0.0081."
    },
    {
      question: "What is 0.64 ÷ 10¹?",
      options: ["0.064", "6.4", "0.0064", "0.604"],
      correct: 0,
      explanation: "10¹ = 10, so move the decimal point 1 place left: 0.64 → 0.064."
    },
    {
      question: "What is 0.9 ÷ 100?",
      options: ["0.009", "0.09", "0.0009", "90"],
      correct: 0,
      explanation: "Move the decimal point 2 places left. You run out of digits, so add placeholder zeros: 0.9 → 0.009."
    },
    {
      question: "When you divide a number by 100, the decimal point moves…",
      options: ["2 places left", "2 places right", "1 place left", "3 places left"],
      correct: 0,
      explanation: "100 = 10², so the decimal point moves 2 places to the LEFT. The value gets smaller."
    },
    {
      question: "Dividing by 10³ is the same as dividing by…",
      options: ["1,000", "100", "30", "3"],
      correct: 0,
      explanation: "10³ = 10 × 10 × 10 = 1,000."
    },
    {
      question: "Why is 5.6 ÷ 100 smaller than 5.6?",
      options: [
        "Dividing by 100 moves the decimal point 2 places left, so the value gets smaller",
        "Dividing by 100 moves the decimal point 2 places right",
        "Dividing by 100 changes the digits 5 and 6",
        "Dividing by 100 adds two zeros to the end of 5.6"
      ],
      correct: 0,
      explanation: "5.6 ÷ 100 = 0.056. The digits stay the same, but the decimal point moves 2 places left, so the value is smaller."
    },

    // ---- Estimating with compatible numbers ----
    {
      question: "Which compatible numbers give the best estimate of 15.8 ÷ 4?",
      options: ["16 ÷ 4 = 4", "15 ÷ 5 = 3", "20 ÷ 4 = 5", "12 ÷ 4 = 3"],
      correct: 0,
      explanation: "15.8 is very close to 16, and 16 ÷ 4 = 4 is a basic fact. Keep the divisor 4 the same."
    },
    {
      question: "Use compatible numbers to estimate 35.6 ÷ 9.",
      options: ["About 4", "About 40", "About 0.4", "About 400"],
      correct: 0,
      explanation: "35.6 is close to 36, and 36 ÷ 9 = 4. So 35.6 ÷ 9 is about 4."
    },
    {
      question: "Use compatible numbers to estimate 24.3 ÷ 8.",
      options: ["About 3", "About 30", "About 0.3", "About 300"],
      correct: 0,
      explanation: "24.3 is close to 24, and 24 ÷ 8 = 3. So 24.3 ÷ 8 is about 3."
    },
    {
      question: "What are compatible numbers?",
      options: [
        "Numbers close to the real numbers that are easy to divide",
        "The exact numbers in the problem",
        "Numbers that always end in 5",
        "Two numbers that add up to 10"
      ],
      correct: 0,
      explanation: "Compatible numbers are close to the numbers in the problem and make a basic division fact, like 8 ÷ 4 for 7.8 ÷ 4."
    },
    {
      question: "Which sentence about an estimate is true?",
      options: [
        "It is not the exact answer, but it helps you predict a reasonable quotient",
        "It is always the exact answer",
        "You only estimate after you finish dividing",
        "An estimate tells you exactly where the decimal point goes in every digit"
      ],
      correct: 0,
      explanation: "An estimate is not the exact answer. You estimate first so you know about how big the quotient should be."
    },
    {
      question: "A 44.8-meter rope is cut into 9 equal pieces. About how long is each piece?",
      options: ["About 5 meters", "About 50 meters", "About 0.5 meters", "About 500 meters"],
      correct: 0,
      explanation: "44.8 is close to 45, and 45 ÷ 9 = 5. Each piece is about 5 meters. 50 meters can't be right, because 9 pieces of 50 m would be 450 m!"
    },

    // ---- Dividing a decimal by a 1-digit number ----
    {
      question: "When you divide 8.4 by 4, where does the decimal point in the quotient go?",
      options: [
        "Straight up, right above the decimal point in the dividend",
        "At the very end of the quotient",
        "Two places to the right of the dividend's decimal point",
        "You leave the decimal point out"
      ],
      correct: 0,
      explanation: "Bring the decimal point straight up into the quotient: 8.4 ÷ 4 = 2.1."
    },
    {
      question: "What is 7.2 ÷ 3?",
      options: ["2.4", "24", "0.24", "2.04"],
      correct: 0,
      explanation: "Estimate: 6 ÷ 3 = 2, so the answer is a bit more than 2. 72 ÷ 3 = 24 → 2.4. Check: 2.4 × 3 = 7.2."
    },
    {
      question: "What is 12.5 ÷ 5?",
      options: ["2.5", "25", "0.25", "2.05"],
      correct: 0,
      explanation: "Estimate: 10 ÷ 5 = 2. 125 ÷ 5 = 25 → 2.5. Check: 2.5 × 5 = 12.5."
    },
    {
      question: "What is 26.4 ÷ 4?",
      options: ["6.6", "66", "0.66", "6.06"],
      correct: 0,
      explanation: "Estimate: 28 ÷ 4 = 7, so the answer is near 7. 264 ÷ 4 = 66 → 6.6. Check: 6.6 × 4 = 26.4."
    },
    {
      question: "What is 21.6 ÷ 9?",
      options: ["2.4", "24", "0.24", "2.6"],
      correct: 0,
      explanation: "Estimate: 18 ÷ 9 = 2. 216 ÷ 9 = 24 → 2.4. Check: 2.4 × 9 = 21.6."
    },
    {
      question: "How can you check that 18.6 ÷ 3 = 6.2?",
      options: [
        "Multiply 6.2 × 3 and see if you get 18.6",
        "Add 6.2 + 3 and see if you get 18.6",
        "Divide 6.2 by 3",
        "Subtract 3 from 18.6"
      ],
      correct: 0,
      explanation: "Check by multiplying: quotient × divisor = dividend. 6.2 × 3 = 18.6 ✅"
    },
    {
      question: "What are the standard division steps, in order?",
      options: [
        "Divide, multiply, subtract, bring down, repeat",
        "Multiply, divide, add, bring down, repeat",
        "Subtract, divide, multiply, bring down, repeat",
        "Bring down, divide, subtract, multiply, repeat"
      ],
      correct: 0,
      explanation: "Divide • multiply • subtract • bring down • repeat."
    },
    {
      question: "Maya says 31.2 ÷ 4 = 78. Which estimate shows she put the decimal point in the wrong place?",
      options: [
        "32 ÷ 4 = 8, so the answer should be near 8, not 78",
        "320 ÷ 4 = 80, so 78 is about right",
        "3 ÷ 4 is less than 1, so the answer should be less than 1",
        "30 ÷ 3 = 10, so 78 is too small"
      ],
      correct: 0,
      explanation: "31.2 is close to 32, and 32 ÷ 4 = 8. The answer must be near 8, so it is 7.8, not 78. Check: 7.8 × 4 = 31.2."
    },

    // ---- Word problems ----
    {
      question: "The science team pours 48.5 liters of water equally into 10 containers. How many liters go into each container?",
      options: ["4.85 liters", "485 liters", "0.485 liters", "48.5 liters"],
      correct: 0,
      explanation: "48.5 ÷ 10: move the decimal point 1 place left → 4.85 liters."
    },
    {
      question: "A team pours 36.5 liters of water equally into 10 containers. Which equation finds the liters in each container?",
      options: ["36.5 ÷ 10", "10 ÷ 36.5", "36.5 × 10", "36.5 − 10"],
      correct: 0,
      explanation: "Sharing a total equally means total ÷ number of groups: 36.5 ÷ 10 = 3.65 liters."
    },
    {
      question: "A teacher shares 22.8 meters of craft string equally among 3 groups. How many meters does each group get?",
      options: ["7.6 meters", "76 meters", "0.76 meters", "7.06 meters"],
      correct: 0,
      explanation: "Estimate: 21 ÷ 3 = 7. 228 ÷ 3 = 76 → 7.6 meters. Check: 7.6 × 3 = 22.8."
    },

    // ---- Math talk vocabulary ----
    {
      question: "In 18.6 ÷ 3 = 6.2, what is the 3 called?",
      options: ["The divisor", "The dividend", "The quotient", "The product"],
      correct: 0,
      explanation: "The divisor is the number you divide by. 18.6 is the dividend and 6.2 is the quotient."
    },
    {
      question: "In 18.6 ÷ 3 = 6.2, which number is the quotient?",
      options: ["6.2", "18.6", "3", "55.8"],
      correct: 0,
      explanation: "The quotient is the answer to a division problem: 6.2."
    }
  ],

  /* ==========================================================
     DAILY HOMEWORK — mixed decimal division review
     ========================================================== */
  skills: [
    {
      key: "t6-review-divide-10n",
      label: "Review: Divide by 10, 100, 1,000",
      generator: "divideDecimalPowerOf10",
      args: {},
      remember: "÷ 10 → 1 place left, ÷ 100 → 2 places left, ÷ 1,000 → 3 places left. 10¹ = 10, 10² = 100, 10³ = 1,000. Add placeholder zeros when needed.",
      workedExample: "6.4 ÷ 10 = 0.64\n6.4 ÷ 100 = 0.064\n6.4 ÷ 1,000 = 0.0064\n5.8 ÷ 10³ = 0.0058"
    },
    {
      key: "t6-review-estimate-compatible",
      label: "Review: Estimate with compatible numbers",
      generator: "estimateDecimalQuotient",
      args: { mode: "compatible" },
      remember: "Pick numbers close to the real ones that make a basic division fact. An estimate isn't exact, but it tells you about how big the quotient should be.",
      workedExample: "7.8 ÷ 4 ≈ 8 ÷ 4 = 2\n19.6 ÷ 5 ≈ 20 ÷ 5 = 4"
    },
    {
      key: "t6-review-divide-by-1-digit",
      label: "Review: Divide a decimal by a 1-digit number",
      generator: "divideDecimalByWhole",
      args: { oneDigit: true },
      remember: "Estimate first. Divide, multiply, subtract, bring down, repeat. Bring the decimal point straight up. Check by multiplying the quotient by the divisor.",
      workedExample: "8.4 ÷ 4\nEstimate: 8 ÷ 4 = 2\n84 ÷ 4 = 21 → 2.1\nCheck: 2.1 × 4 = 8.4"
    }
  ]
};
