/* ==========================================================
   Math Chapter 18 — Divide Decimals
   Growing chapter for enVision Topic 6 (Divide Decimals).
   Lesson 6-1: Patterns for Dividing with Decimals (12/7) — from the
   6-1 Homework (Additional Practice), 6-1 Reteaching and the 6-1
   Family Engagement page. Dividing by 10, 100, 1,000 and 10^n by
   moving the decimal point to the left.
   Adds the divideDecimalPowerOf10 generator.
   Lesson 6-2: Estimate Decimal Quotients (12/8) — from the 6-2
   Homework (Additional Practice) and the Lesson 6-2 Do Now (Daily
   Review). Estimate by rounding to the nearest whole number or by
   using compatible numbers; check if an estimate is reasonable.
   Adds the estimateDecimalQuotient generator.
   ========================================================== */

export const chapter = {
  id: "chapter-18-divide-decimals",
  name: "Divide Decimals",
  shortName: "Divide Decimals",

  studyGuideHtml: `
    <h2>➗ Divide Decimals</h2>
    <p>Topic 6 is all about dividing with decimals. It starts with a shortcut: when you divide by 10, 100 or 1,000, the digits stay the same and the <strong>decimal point moves to the left</strong>. Then it shows how to <strong>estimate</strong> a decimal quotient, so you know about how big the answer should be.</p>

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

      <div class="sg-row">
        <span class="sg-label">6-2 Estimate by Rounding 🎯</span>
        <div class="sg-def" style="background:#E8F8F5; border-left-color: var(--accent-green);">
          Round each number to the <strong>nearest whole number</strong>, then divide.<br><br>
          <strong>Estimate 28.4 ÷ 9.5</strong><br>
          • 28.4 rounds to <strong>28</strong><br>
          • 9.5 rounds to <strong>10</strong><br>
          • 28 ÷ 10 = <strong>2.8</strong>
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">6-2 Estimate with Compatible Numbers 🤝</span>
        <div class="sg-def">
          <strong>Compatible numbers</strong> are close to the real numbers and easy to divide in your head — think of a <strong>basic division fact</strong>.<br><br>
          <strong>Estimate 28.4 ÷ 9.5</strong><br>
          • 27 ÷ 9 = <strong>3</strong> (27 is close to 28.4, 9 is close to 9.5)<br><br>
          More examples:<br>
          • 52.3 ÷ 11.4 → 55 ÷ 11 = <strong>5</strong><br>
          • 25.1 ÷ 8 → 24 ÷ 8 = <strong>3</strong><br>
          • 197.6 ÷ 5.48 → 200 ÷ 5 = <strong>40</strong>
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">6-2 Is It Reasonable? 🤔</span>
        <div class="sg-def" style="background:#FFF9C4;">
          Estimate first, then check the answer is the right size.<br><br>
          Is 100 a reasonable estimate for 915.25 ÷ 88.22?<br>
          900 ÷ 90 = <strong>10</strong>, so <strong>no</strong> — 100 is 10 times too big.<br><br>
          Connor cuts a 78.5 cm board into 4 equal pieces.<br>
          80 ÷ 4 = <strong>20</strong> → each piece is about <strong>20 cm</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">6-2 Better Value 🧦</span>
        <div class="sg-def">
          Estimate the price of <strong>one</strong> item to compare deals.<br>
          • 12 pairs of socks for $35.75 → $36 ÷ 12 = about <strong>$3</strong> a pair<br>
          • 8 pairs of socks for $31.15 → $32 ÷ 8 = about <strong>$4</strong> a pair<br>
          The 12 pairs are the <strong>better value</strong> (less per pair).
        </div>
      </div>
    </div>

    <div class="highlight">
      <strong>Common Mistake:</strong> Moving the decimal point the wrong way. Dividing by 10, 100 or 1,000 makes a number <strong>smaller</strong>, so the point moves <strong>left</strong>. (Multiplying moves it right.) Quick check: 3,248.9 ÷ 1,000 should be much smaller than 3,248.9 → <strong>3.2489</strong>.<br><br>
      <strong>Estimating mistake:</strong> Picking numbers that are hard to divide. For 25.1 ÷ 8, use <strong>24</strong> ÷ 8 = 3 (a basic fact), not 25 ÷ 8.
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
      question: "Estimate 28.4 ÷ 9.5 by rounding each number to the nearest whole number.",
      options: ["2.8", "28", "0.28", "3.8"],
      correct: 0,
      explanation: "28.4 rounds to 28 and 9.5 rounds to 10. 28 ÷ 10 = 2.8."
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
    },
    {
      question: "Use compatible numbers to estimate 13.07 ÷ 7.41.",
      options: ["About 2", "About 20", "About 0.2", "About 200"],
      correct: 0,
      explanation: "13.07 is close to 14 and 7.41 is close to 7. 14 ÷ 7 = 2."
    },
    {
      question: "Estimate 52.3 ÷ 11.4 with compatible numbers: 55 ÷ 11 = ▢",
      options: ["5", "50", "0.5", "6"],
      correct: 0,
      explanation: "55 and 11 are compatible numbers because 55 ÷ 11 = 5 is easy to do in your head."
    },
    {
      question: "Which compatible numbers are best for estimating 25.1 ÷ 8?",
      options: ["24 ÷ 8", "25 ÷ 8", "20 ÷ 10", "30 ÷ 5"],
      correct: 0,
      explanation: "24 is close to 25.1, and 24 ÷ 8 = 3 is a basic fact. 25 ÷ 8 doesn't divide evenly."
    },
    {
      question: "Use compatible numbers to estimate 82.77 ÷ 7.5.",
      options: ["About 10", "About 1", "About 100", "About 0.1"],
      correct: 0,
      explanation: "82.77 is close to 80 and 7.5 is close to 8. 80 ÷ 8 = 10."
    },
    {
      question: "Use compatible numbers to estimate 496.3 ÷ 98.",
      options: ["About 5", "About 50", "About 0.5", "About 500"],
      correct: 0,
      explanation: "496.3 is close to 500 and 98 is close to 100. 500 ÷ 100 = 5."
    },
    {
      question: "Use compatible numbers to estimate 41.3 ÷ 6.76.",
      options: ["About 6", "About 60", "About 0.6", "About 600"],
      correct: 0,
      explanation: "41.3 is close to 42 and 6.76 is close to 7. 42 ÷ 7 = 6."
    },
    {
      question: "Use compatible numbers to estimate 1.76 ÷ 0.91.",
      options: ["About 2", "About 20", "About 0.2", "About 200"],
      correct: 0,
      explanation: "1.76 is close to 2 and 0.91 is close to 1. 2 ÷ 1 = 2."
    },
    {
      question: "Use compatible numbers to estimate 384.4 ÷ 88.1.",
      options: ["About 4", "About 40", "About 0.4", "About 400"],
      correct: 0,
      explanation: "384.4 is close to 360 and 88.1 is close to 90. 36 ÷ 9 = 4, so 360 ÷ 90 = 4."
    },
    {
      question: "Elena wants to estimate 197.6 ÷ 5.48. Which number sentence is the best way to estimate?",
      options: ["200 ÷ 5 = 40", "100 ÷ 5 = 20", "100 ÷ 10 = 10", "200 ÷ 10 = 20"],
      correct: 0,
      explanation: "197.6 is close to 200 and 5.48 is close to 5. 200 ÷ 5 = 40. The others change the numbers too much."
    },
    {
      question: "Connor cuts a board that is 78.5 centimeters long into 4 equal pieces. What is the best estimate for each piece?",
      options: ["20 cm", "2 cm", "5 cm", "25 cm"],
      correct: 0,
      explanation: "78.5 is close to 80, and 80 ÷ 4 = 20. Each piece is about 20 cm."
    },
    {
      question: "Is 100 a reasonable estimate for 915.25 ÷ 88.22?",
      options: [
        "No. 900 ÷ 90 = 10, so the quotient is about 10",
        "Yes. 900 ÷ 9 = 100",
        "Yes. 1,000 ÷ 10 = 100",
        "No. The quotient is about 1,000"
      ],
      correct: 0,
      explanation: "88.22 is close to 90, not 9. 900 ÷ 90 = 10, so 100 is 10 times too big."
    },
    {
      question: "Ms. Barton and three neighbors share the cost of a $439.20 snowblower equally. About how much is each person's share?",
      options: ["About $110", "About $146", "About $44", "About $1,100"],
      correct: 0,
      explanation: "Ms. Barton plus 3 neighbors = 4 people. $439.20 is close to $440, and 440 ÷ 4 = 110. Each pays about $110."
    },
    {
      question: "Use estimation: which is the better value — 12 pairs of socks for $35.75 or 8 pairs for $31.15?",
      options: [
        "12 pairs (about $3 a pair)",
        "8 pairs (about $3 a pair)",
        "8 pairs (about $4 a pair)",
        "They cost the same per pair"
      ],
      correct: 0,
      explanation: "$36 ÷ 12 = $3 a pair. $32 ÷ 8 = $4 a pair. The 12 pairs cost less per pair, so they are the better value."
    },
    {
      question: "Hodi needs 4 birdhouse walls, each 5.5 inches long. His board is 24.5 inches long. Use compatible numbers: is the board long enough?",
      options: [
        "Yes. 24 ÷ 4 = 6, and 6 inches is more than 5.5 inches",
        "No. 24 ÷ 4 = 4, and 4 inches is less than 5.5 inches",
        "No. 20 ÷ 4 = 5, and 5 inches is less than 5.5 inches",
        "Yes. 24 ÷ 6 = 4, and 4 inches is enough"
      ],
      correct: 0,
      explanation: "24.5 is close to 24, and 24 ÷ 4 = 6. Each piece could be about 6 inches, which is more than the 5.5 inches needed. (Check: 4 × 5.5 = 22, and 22 < 24.5.)"
    },
    {
      question: "A donation drive collected $3,982 from 38 donors, each giving about the same amount. About how much did each donor give?",
      options: ["About $100", "About $10", "About $1,000", "About $1"],
      correct: 0,
      explanation: "$3,982 is close to $4,000 and 38 is close to 40. 4,000 ÷ 40 = 100."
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
    },
    {
      key: "estimate-decimal-quotient",
      label: "Estimate decimal quotients",
      generator: "estimateDecimalQuotient",
      args: {},
      remember: "Two ways to estimate: (1) round each number to the nearest whole number, then divide; (2) use compatible numbers — numbers close to the real ones that make a basic division fact.",
      workedExample: "Estimate 28.4 ÷ 9.5\nRounding: 28 ÷ 10 = 2.8\nCompatible numbers: 27 ÷ 9 = 3"
    }
  ]
};
