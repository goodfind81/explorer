/* ==========================================================
   Math Chapter 18 — Divide Decimals
   Growing chapter for enVision Topic 6 (Divide Decimals).
   Lesson 6-1: Patterns for Dividing with Decimals (12/7) — from the
   6-1 Homework (Additional Practice), 6-1 Reteaching and the 6-1
   Family Engagement page. Dividing by 10, 100, 1,000 and 10^n by
   moving the decimal point to the left.
   Adds the divideDecimalPowerOf10 generator.
   ========================================================== */

export const chapter = {
  id: "chapter-18-divide-decimals",
  name: "Divide Decimals",
  shortName: "Divide Decimals",

  studyGuideHtml: `
    <h2>➗ Divide Decimals</h2>
    <p>Topic 6 is all about dividing with decimals. It starts with a shortcut: when you divide by 10, 100 or 1,000, the digits stay the same and the <strong>decimal point moves to the left</strong>.</p>

    <div class="study-guide">
      <div class="sg-row">
        <span class="sg-label">6-1 The Big Pattern 🔁</span>
        <div class="sg-def" style="background:#E8F8F5; border-left-color: var(--accent-green);">
          <strong>2,500 ÷ 10 = 250</strong><br>
          <strong>250 ÷ 10 = 25</strong><br>
          <strong>25 ÷ 10 = 2.5</strong><br>
          <strong>2.5 ÷ 10 = 0.25</strong><br><br>
          The divisor is always 10, and each quotient is <strong>1/10</strong> the value of the one before it.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">6-1 Move the Decimal Point Left ⬅️</span>
        <div class="sg-def">
          The exponent tells you how many places to move.<br>
          • ÷ 10 or 10<sup>1</sup> → <strong>1 place</strong> left<br>
          • ÷ 100 or 10<sup>2</sup> → <strong>2 places</strong> left<br>
          • ÷ 1,000 or 10<sup>3</sup> → <strong>3 places</strong> left<br>
          • ÷ 10,000 or 10<sup>4</sup> → <strong>4 places</strong> left<br>
          • ÷ 10<sup>0</sup> = ÷ 1 → the number <strong>doesn't change</strong> (15 ÷ 10<sup>0</sup> = 15)<br><br>
          <strong>Example:</strong> Sanjai has 275 pounds of clay for 100 bowls.<br>
          275 ÷ 100 → move 2 places left → <strong>2.75 pounds</strong> per bowl.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">6-1 Hidden Decimal Point 👀</span>
        <div class="sg-def" style="background:#FFF9C4;">
          A whole number's decimal point is hiding at the <strong>end</strong>.<br>
          8,020 = 8,020. → ÷ 10<sup>2</sup> → <strong>80.2</strong><br>
          720 = 720. → ÷ 100 → <strong>7.2</strong>
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">6-1 Insert Zeros 0️⃣</span>
        <div class="sg-def" style="background:#FCE8E8; border-left-color: var(--accent-red);">
          Sometimes you run out of digits. Write zeros in front so the decimal point can keep moving.<br>
          • 4 ÷ 100 → 4. → .04 → <strong>0.04</strong><br>
          • 16 ÷ 10<sup>3</sup> → 16. → .016 → <strong>0.016</strong><br>
          • 20 ÷ 10<sup>4</sup> → <strong>0.002</strong>
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">6-1 Division Words 📚</span>
        <div class="sg-def">
          In <strong>36.8 ÷ 10 = 3.68</strong>:<br>
          • <strong>dividend</strong> = 36.8 (the number being divided)<br>
          • <strong>divisor</strong> = 10 (the number you divide by)<br>
          • <strong>quotient</strong> = 3.68 (the answer)
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">6-1 Word Problems 🚗</span>
        <div class="sg-def">
          Cristina drives 2,775.4 miles in 10 days, the same distance each day.<br>
          Expression: <strong>2,775.4 ÷ 10</strong> → move 1 place left → <strong>277.54 miles</strong> each day.<br><br>
          Look for "equal" or "each" — that's a clue to divide.
        </div>
      </div>
    </div>

    <div class="highlight">
      <strong>Common Mistake:</strong> Moving the decimal point the wrong way. Dividing by 10, 100 or 1,000 makes a number <strong>smaller</strong>, so the point moves <strong>left</strong>. (Multiplying moves it right.) Quick check: 3,248.9 ÷ 1,000 should be much smaller than 3,248.9 → <strong>3.2489</strong>.
    </div>

    <div class="fun-fact">
      <span>💡</span>
      <div><strong>Einstein Wonders:</strong> Dividing by 10 is like sharing among 10 friends. Each friend gets 1/10 of the whole. Do it again and each share is 1/10 of that — so ÷ 100 means 1/100 of the whole!</div>
    </div>
  `,

  miniCheck: [
    {
      question: "What is 2,500 ÷ 10?",
      options: ["25", "250", "2,500", "25,000"],
      correct: 1,
      explanation: "Dividing by 10 moves the decimal point 1 place left: 2,500. → 250."
    },
    {
      question: "Sanjai has 275 pounds of clay for 100 identical bowls. How much clay is in each bowl?",
      options: ["27.5 pounds", "2.75 pounds", "0.275 pounds", "2,750 pounds"],
      correct: 1,
      explanation: "275 ÷ 100: move the decimal point 2 places left → 2.75 pounds."
    },
    {
      question: "What is 20 ÷ 10^3?",
      options: ["0.2", "0.02", "0.002", "2"],
      correct: 1,
      explanation: "10^3 = 1,000, so move the decimal point 3 places left. Insert a zero: 20. → 0.020 → 0.02."
    },
    {
      question: "To divide by 10^2, how do you move the decimal point?",
      options: ["2 places to the left", "2 places to the right", "1 place to the left", "3 places to the left"],
      correct: 0,
      explanation: "10^2 = 100. Dividing by 100 moves the decimal point 2 places to the left."
    },
    {
      question: "What is 3,248.9 ÷ 1,000?",
      options: ["324.89", "32.489", "3.2489", "0.32489"],
      correct: 2,
      explanation: "1,000 has 3 zeros, so move the decimal point 3 places left: 3,248.9 → 3.2489."
    }
  ],

  chapterQuiz: [
    {
      question: "Fill in the missing divisor: 250 ÷ ▢ = 25",
      options: ["1", "10", "100", "1,000"],
      correct: 1,
      explanation: "The decimal point moved 1 place left, so the divisor is 10. 250 ÷ 10 = 25."
    },
    {
      question: "What is 2.5 ÷ 10?",
      options: ["25", "0.25", "0.025", "2.5"],
      correct: 1,
      explanation: "Move the decimal point 1 place left: 2.5 → 0.25."
    },
    {
      question: "Look at the quotients 250, 25, 2.5, 0.25. How does each number compare to the one before it?",
      options: ["It is 1/10 the value", "It is 10 times the value", "It is 1/100 the value", "It is 100 times the value"],
      correct: 0,
      explanation: "Each time you divide by 10, the new number is 1/10 the value of the one before it."
    },
    {
      question: "What is 20 ÷ 10^4?",
      options: ["0.2", "0.02", "0.002", "0.0002"],
      correct: 2,
      explanation: "10^4 = 10,000, so move the decimal point 4 places left. 20. → 0.0020 → 0.002."
    },
    {
      question: "What is $6,750 ÷ 10^2?",
      options: ["$675", "$67.50", "$6.75", "$0.675"],
      correct: 1,
      explanation: "10^2 = 100. Move the decimal point 2 places left: $6,750 → $67.50."
    },
    {
      question: "What is $6,750 ÷ 10^3?",
      options: ["$67.50", "$6.75", "$0.675", "$675"],
      correct: 1,
      explanation: "10^3 = 1,000. Move the decimal point 3 places left: $6,750 → $6.75."
    },
    {
      question: "What is 9.6 ÷ 10^1?",
      options: ["96", "0.96", "0.096", "9.6"],
      correct: 1,
      explanation: "10^1 = 10. Move the decimal point 1 place left: 9.6 → 0.96."
    },
    {
      question: "What is 1.2 ÷ 10^2?",
      options: ["0.12", "0.012", "0.0012", "120"],
      correct: 1,
      explanation: "10^2 = 100. Move 2 places left and insert a zero: 1.2 → 0.012."
    },
    {
      question: "What is 4 ÷ 100?",
      options: ["0.4", "0.04", "0.004", "400"],
      correct: 1,
      explanation: "4 = 4. Move the decimal point 2 places left and insert a zero: 0.04."
    },
    {
      question: "What is 15 ÷ 10^0?",
      options: ["15", "1.5", "0.15", "0"],
      correct: 0,
      explanation: "10^0 = 1, and any number divided by 1 stays the same. 15 ÷ 1 = 15."
    },
    {
      question: "What is 30.9 ÷ 100?",
      options: ["3.09", "0.309", "0.0309", "3,090"],
      correct: 1,
      explanation: "Move the decimal point 2 places left: 30.9 → 0.309."
    },
    {
      question: "What is 8,020 ÷ 10^2?",
      options: ["802", "80.2", "8.02", "0.802"],
      correct: 1,
      explanation: "10^2 = 100. 8,020. → move 2 places left → 80.20 = 80.2."
    },
    {
      question: "What is 150 ÷ 10^3?",
      options: ["15", "1.5", "0.15", "0.015"],
      correct: 2,
      explanation: "10^3 = 1,000. 150. → move 3 places left → 0.150 = 0.15."
    },
    {
      question: "What is 3,500 ÷ 10^4?",
      options: ["3.5", "0.35", "0.035", "35"],
      correct: 1,
      explanation: "10^4 = 10,000. 3,500. → move 4 places left → 0.3500 = 0.35."
    },
    {
      question: "What is 720 ÷ 100?",
      options: ["72", "7.2", "0.72", "0.072"],
      correct: 1,
      explanation: "720. → move 2 places left → 7.20 = 7.2."
    },
    {
      question: "In 36.8 ÷ 10 = 3.68, which number is the divisor?",
      options: ["36.8", "10", "3.68", "1"],
      correct: 1,
      explanation: "The divisor is the number you divide by: 10. The dividend is 36.8 and the quotient is 3.68."
    },
    {
      question: "Cristina drives 2,775.4 miles in 10 days. She drives the same distance each day. How many miles does she drive each day?",
      options: ["277.54", "27.754", "2,775.4", "27,754"],
      correct: 0,
      explanation: "2,775.4 ÷ 10: move the decimal point 1 place left → 277.54 miles."
    },
    {
      question: "A city splits a 3,694.7-foot strip of land into 10 equal garden plots. How long is each plot?",
      options: ["369.47 feet", "36.947 feet", "3,694.7 feet", "36,947 feet"],
      correct: 0,
      explanation: "3,694.7 ÷ 10: move the decimal point 1 place left → 369.47 feet."
    },
    {
      question: "What is 539 ÷ 10^3?",
      options: ["53.9", "5.39", "0.539", "0.0539"],
      correct: 2,
      explanation: "10^3 = 1,000. 539. → move 3 places left → 0.539."
    },
    {
      question: "Which equation is true when n = 100?",
      options: ["12.4 ÷ n = 0.124", "3.8 ÷ n = 0.38", "850.4 ÷ n = 85.04", "0.41 ÷ n = 0.041"],
      correct: 0,
      explanation: "Dividing by 100 moves the decimal point 2 places left: 12.4 → 0.124. The others only moved it 1 place."
    },
    {
      question: "Which equation is true when d = 10^3?",
      options: ["37,162 ÷ d = 3.7162", "2.7 ÷ d = 0.027", "168.2 ÷ d = 1.682", "80.7 ÷ d = 0.0807"],
      correct: 3,
      explanation: "10^3 = 1,000, so the decimal point moves 3 places left: 80.7 → 0.0807. The others moved it 4 places or 2 places."
    },
    {
      question: "Lance says 2,376 ÷ 10^2 is the same as 2,376 × 0.1. Is he correct?",
      options: [
        "No. 2,376 ÷ 10^2 = 23.76, but 2,376 × 0.1 = 237.6",
        "Yes. Both equal 237.6",
        "Yes. Both equal 23.76",
        "No. 2,376 ÷ 10^2 = 237,600"
      ],
      correct: 0,
      explanation: "÷ 10^2 moves the decimal point 2 places left (23.76). × 0.1 is the same as ÷ 10, which moves it only 1 place (237.6)."
    },
    {
      question: "A stack of 10^2 pennies is 6.1 inches tall. A stack of 10^2 dimes is 5.3 inches tall. How much taller is a stack of 10 pennies than a stack of 10 dimes?",
      options: ["0.08 inch", "0.8 inch", "0.008 inch", "0.88 inch"],
      correct: 0,
      explanation: "10 is 1/10 of 100, so divide each height by 10: pennies 0.61 in., dimes 0.53 in. 0.61 − 0.53 = 0.08 inch."
    },
    {
      question: "10 friends share the cost of 100 cups ($5.45), 100 plates ($4.75), a punchbowl ($11.50) and 200 balloons ($7.80 for each 100). How much does each friend pay?",
      options: ["$3.73", "$2.95", "$37.30", "$0.37"],
      correct: 0,
      explanation: "200 balloons = 2 × $7.80 = $15.60. Total: $5.45 + $4.75 + $11.50 + $15.60 = $37.30. Then $37.30 ÷ 10 = $3.73."
    },
    {
      question: "On a map, 1,000 miles is 13.7 inches. How many inches is 100 miles on the same map, rounded to the nearest tenth?",
      options: ["1.4 inches", "0.14 inches", "13.7 inches", "137 inches"],
      correct: 0,
      explanation: "100 miles is 1/10 of 1,000 miles, so divide by 10: 13.7 ÷ 10 = 1.37, which rounds to 1.4 inches."
    },
    {
      question: "What is 75.9 ÷ 100?",
      options: ["7.59", "0.759", "0.0759", "7,590"],
      correct: 1,
      explanation: "Move the decimal point 2 places left: 75.9 → 0.759."
    },
    {
      question: "What is 16 ÷ 10^3?",
      options: ["0.016", "0.16", "1.6", "0.0016"],
      correct: 0,
      explanation: "10^3 = 1,000. 16. → move 3 places left, inserting a zero → 0.016."
    },
    {
      question: "What is $0.80 ÷ 10?",
      options: ["$0.08", "$0.80", "$8", "$0.008"],
      correct: 0,
      explanation: "Move the decimal point 1 place left: $0.80 → $0.08."
    }
  ],

  skills: [
    {
      key: "divide-decimal-10n",
      label: "Divide by powers of 10",
      generator: "divideDecimalPowerOf10",
      args: {},
      remember: "Dividing by 10, 100, 1,000 or 10^n moves the decimal point LEFT — the exponent tells you how many places. Insert zeros if you run out of digits.",
      workedExample: "2,500 ÷ 10 = 250\n250 ÷ 10 = 25\n25 ÷ 10 = 2.5\n2.5 ÷ 10 = 0.25\n16 ÷ 10^3 = 0.016"
    }
  ]
};
