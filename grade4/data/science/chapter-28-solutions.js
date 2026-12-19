/* ==========================================================
   Science Chapter 28 — Chemistry: Solutions, Solutes & Solvents
   Second chapter of the Chemistry tab. Follows Chapter 27.
   Built from: "Chemistry 2026 day 3" (Thu 12/17): dissolve, solute
   and solvent definitions, the salt-and-water and bead models,
   "Solute or Solvent?" game (sweetened tea, soda, chocolate milk,
   preserved apple juice), and Part 3 of the Mixture Lab (screening,
   filtering, evaporating dishes).
   "Chemistry 2026 day 4" (Fri 12/18): "The Disappearing Candy Cane"
   lab (question, materials, procedure, recording sheet, safety).
   Also uses the "Solutions" page of the Chemistry homework packet
   (shown on the 12/11 slides, due 12/18), held back from Chapter 27.
   Left out: the "Sand Water" game slide (it calls sand in water a
   solution, but its photo shows the sand sitting undissolved).
   Not given in the slides, so flagged in the review notes: which tool
   separated which mixture, the candy cane variables, and the candy
   cane results (no result is taught here).
   Skipped: Do Now and clean-up directions, video title slides.
   ========================================================== */

export const chapter = {
  id: "chapter-28-solutions",
  name: "Chemistry: Solutions, Solutes & Solvents",
  shortName: "Solutions",

  studyGuideHtml: `
    <h2>🥤 Chemistry: Solutions, Solutes &amp; Solvents</h2>
    <p>Stir salt into water and the salt seems to vanish! It didn't disappear: it <strong>dissolved</strong>. This chapter covers <strong>solutions</strong>, how to tell a <strong>solute</strong> from a <strong>solvent</strong>, tools for <strong>separating mixtures</strong>, and the <strong>Disappearing Candy Cane</strong> lab.</p>

    <div class="study-guide">
      <div class="sg-row">
        <span class="sg-label">What is a solution? 🧂</span>
        <div class="sg-def">
          <strong>Solution:</strong> a <strong>mixture</strong> of two or more substances in which all the parts are <strong>mixed evenly</strong>.<br>
          The parts are blended so well that you <strong>can't see them separately</strong>.<br>
          <strong>Salt water</strong> is a solution. No part of the water is saltier than another part.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Dissolve 💧</span>
        <div class="sg-def" style="background:#E3F2FD; border-left-color: var(--primary-blue);">
          <strong>Dissolve:</strong> when a substance <strong>breaks up</strong> from larger crystals or groups of molecules into <strong>much smaller groups or individual molecules</strong> after mixing with another substance.<br>
          In class, beads showed how this works: the "salt" beads start in one block, break apart, and spread through the "water" beads to make "salt water."
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Solute vs. Solvent ⚖️</span>
        <div class="sg-def" style="background:#FFF9C4;">
          Every solution is made of a solute and a solvent.<br>
          • <strong>Solute:</strong> the substance <strong>YOU add</strong> that is <strong>being dissolved</strong>. Often a solid, but it can be a liquid or a gas.<br>
          • <strong>Solvent:</strong> the substance, usually with a <strong>larger volume</strong>, that <strong>causes the solute to dissolve</strong>. Usually a liquid.<br>
          <strong>Memory trick:</strong> sol<strong>U</strong>te = what yo<strong>U</strong> add. sol<strong>V</strong>ent = larger <strong>V</strong>olume.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Solute or Solvent? Examples 🍫</span>
        <div class="sg-def" style="background:#E8F5E9;">
          • <strong>Salt water:</strong> solute = salt, solvent = water<br>
          • <strong>Sweetened tea:</strong> solute = sugar (sucrose), solvent = tea<br>
          • <strong>Soda:</strong> solute = carbon dioxide gas (CO<sub>2</sub>), solvent = flavored water<br>
          • <strong>Chocolate milk:</strong> solute = chocolate syrup (or sugar and cocoa), solvent = milk<br>
          • <strong>Preserved apple juice:</strong> solute = vitamin C (ascorbic acid), solvent = apple juice<br>
          • <strong>Fruit punch:</strong> solute = fruit flavoring, solvent = water<br>
          • <strong>Sparkling water:</strong> solute = carbon dioxide, solvent = water
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Separating mixtures 🕸️</span>
        <div class="sg-def" style="background:#F3E5F5;">
          Part 3 of the Mixture Lab: how could we separate each substance from the water?<br>
          • <strong>Screening:</strong> pour the mixture through a <strong>screen</strong>. Big pieces, like <strong>gravel</strong>, stay on top.<br>
          • <strong>Filtering:</strong> a <strong>filter</strong> is a <strong>fine-mesh screen</strong> with holes so small you can't see them with your plain eye. It can catch a fine <strong>powder</strong>. Coffee filters work this way.<br>
          • <strong>Evaporating:</strong> dissolved <strong>salt</strong> is too small to catch. Leave the salt water in an <strong>evaporating dish</strong>: the water evaporates and the salt stays behind.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">The Disappearing Candy Cane 🍬</span>
        <div class="sg-def" style="background:#FFEBEE;">
          <strong>Question:</strong> Does the temperature of the water affect how quickly a candy cane dissolves?<br>
          <strong>Materials:</strong> two matching candy cane pieces, two clear cups, cool water, warm water, a measuring jug, a timer, and a thermometer.<br>
          1. Predict what will happen.<br>
          2. Put <strong>100 mL of cool water</strong> (about 15–20 °C) in one cup and <strong>100 mL of warm water</strong> (about 35–40 °C) in the other. Take the temperatures.<br>
          3. Add one candy piece to each cup <strong>at the same time</strong> and start the timer. <strong>Do not stir.</strong><br>
          4. Watch for up to <strong>10 minutes</strong> and record what you see.<br>
          5. Compare the cups and write a conclusion <strong>with evidence</strong>.<br>
          <strong>Safety:</strong> do not taste anything, and let an adult handle the warm water.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Why was it a fair test? 🔍</span>
        <div class="sg-def" style="background:#E0F7FA;">
          • <strong>Independent variable</strong> (what we change): the water <strong>temperature</strong><br>
          • <strong>Dependent variable</strong> (what we measure): <strong>how quickly</strong> the candy dissolves<br>
          • <strong>Controlled variables</strong> (kept the same): amount of water, size of the candy, starting time, and no stirring
        </div>
      </div>
    </div>

    <div class="highlight">
      <strong>Common mistake:</strong> Mixing up solute and solvent. Ask two questions: Which one did <strong>YOU add</strong> that is being dissolved? That's the <strong>solute</strong>. Which one has the <strong>larger volume</strong> and does the dissolving? That's the <strong>solvent</strong>.
    </div>

    <div class="fun-fact">
      <span>💡</span>
      <div><strong>Einstein Wonders:</strong> What is a solution? You may have one in your cup! In soda, the solute is a <strong>gas</strong>: carbon dioxide dissolved in flavored water.</div>
    </div>
  `,

  miniCheck: [
    {
      question: "What is a solution?",
      options: ["A mixture in which all the parts are mixed evenly", "A mixture with clumps you can pick out", "A single element", "A kind of energy"],
      correct: 0,
      explanation: "A solution is a mixture of two or more substances in which all the parts are mixed evenly."
    },
    {
      question: "What is the solute?",
      options: ["The substance you add that is being dissolved", "The substance that does the dissolving", "The cup that holds the liquid", "The tool used to stir"],
      correct: 0,
      explanation: "The solute is the substance YOU add that is being dissolved."
    },
    {
      question: "In salt water, what is the solvent?",
      options: ["Water", "Salt", "The spoon", "Air"],
      correct: 0,
      explanation: "Water has the larger volume and causes the salt to dissolve, so it is the solvent."
    },
    {
      question: "What is a filter?",
      options: ["A fine-mesh screen with tiny holes", "A dish for heating salt", "A cup for measuring water", "A type of solute"],
      correct: 0,
      explanation: "A filter is a fine-mesh screen with holes so small they can't be seen with your plain eye."
    },
    {
      question: "What did the candy cane lab investigate?",
      options: ["Whether water temperature affects how quickly candy dissolves", "Whether candy floats better in salt water", "Which candy cane flavor is the sweetest", "How much a candy cane weighs"],
      correct: 0,
      explanation: "The question was: does the temperature of the water affect how quickly the candy cane dissolves?"
    }
  ],

  chapterQuiz: [
    // --- Solutions and dissolving ---
    {
      question: "A solution is a special kind of what?",
      options: ["Mixture", "Element", "Atom", "Energy"],
      correct: 0,
      explanation: "A solution is a mixture in which all the parts are mixed evenly."
    },
    {
      question: "Which of these is a solution?",
      options: ["Salt water", "Trail mix", "Fruit salad", "Gravel in water"],
      correct: 0,
      explanation: "In salt water, the salt is mixed evenly through the water. You can see the separate parts of the others."
    },
    {
      question: "You stir a tablespoon of salt into a glass of water until it dissolves. Which part is saltiest?",
      options: ["No part; it is equally salty all through", "The top", "The bottom", "The middle"],
      correct: 0,
      explanation: "The salt mixes evenly with the water, so no one part is saltier than another."
    },
    {
      question: "Why can't you see the separate parts of a solution?",
      options: ["They are blended together very well", "They have turned into energy", "One part has left the cup", "They are all the same element"],
      correct: 0,
      explanation: "The parts of a solution are blended so well that you cannot see them separately."
    },
    {
      question: "What happens to a substance when it dissolves?",
      options: ["It breaks up into much smaller groups or single molecules", "It clumps together into larger crystals", "It stops being matter", "It sinks and stays in one piece"],
      correct: 0,
      explanation: "Dissolving means breaking up from larger crystals into much smaller groups or individual molecules."
    },
    {
      question: "Salt is stirred into water and you can't see it anymore. Where is the salt?",
      options: ["Spread through the water in tiny pieces", "It is gone forever", "It turned into water", "It floated into the air"],
      correct: 0,
      explanation: "The salt dissolved. It broke into tiny pieces that spread through the water."
    },
    {
      question: "In the bead model, what did the block of beads breaking apart show?",
      options: ["Salt dissolving", "Water freezing", "Gravel being screened", "Water evaporating"],
      correct: 0,
      explanation: "The \"salt\" beads broke apart and spread through the \"water\" beads, just as salt dissolves."
    },
    {
      question: "In the bead model, what did the salt beads and water beads make when mixed?",
      options: ["\"Salt water\"", "\"Sand\"", "\"Soda\"", "\"Ice\""],
      correct: 0,
      explanation: "Mixing the \"salt\" and \"water\" beads made the model of \"salt water.\""
    },
    // --- Solute and solvent ---
    {
      question: "What are the two parts of a solution called?",
      options: ["Solute and solvent", "Proton and neutron", "Screen and filter", "Mass and volume"],
      correct: 0,
      explanation: "A solution is made up of a solute and a solvent."
    },
    {
      question: "What does the solvent do?",
      options: ["Causes the solute to dissolve", "Gets dissolved by the solute", "Catches pieces of gravel", "Measures the temperature"],
      correct: 0,
      explanation: "The solvent is the substance that causes the solute to dissolve."
    },
    {
      question: "Which part of a solution usually has the larger volume?",
      options: ["The solvent", "The solute", "The crystals", "The filter"],
      correct: 0,
      explanation: "The solvent usually has the larger volume. Remember: solVent, Volume."
    },
    {
      question: "The \"u\" in \"solute\" can help you remember which clue?",
      options: ["It is what YOU add", "It is always underwater", "It is usually larger", "It is unable to dissolve"],
      correct: 0,
      explanation: "SolUte: the substance YOU add that is being dissolved."
    },
    {
      question: "A solvent is usually in which state?",
      options: ["Liquid", "Solid", "Gas", "Ice"],
      correct: 0,
      explanation: "A solvent is usually a liquid, such as water."
    },
    {
      question: "Which statement about solutes is true?",
      options: ["A solute can be a solid, a liquid, or a gas", "A solute must be a solid", "A solute must be a liquid", "A solute can never be a gas"],
      correct: 0,
      explanation: "A solute is often a solid, but it can also be a liquid or a gas."
    },
    {
      question: "In sweetened tea, what is the solute?",
      options: ["Sugar", "Tea", "The mug", "Steam"],
      correct: 0,
      explanation: "You add the sugar and it is dissolved, so sugar is the solute."
    },
    {
      question: "In sweetened tea, what is the solvent?",
      options: ["Tea", "Sugar", "The spoon", "Salt"],
      correct: 0,
      explanation: "The tea has the larger volume and causes the sugar to dissolve."
    },
    {
      question: "In soda, which substance is the solute?",
      options: ["Carbon dioxide gas", "Flavored water", "The bottle", "Vitamin C"],
      correct: 0,
      explanation: "Carbon dioxide gas is dissolved in flavored water, so it is the solute."
    },
    {
      question: "In soda, which substance is the solvent?",
      options: ["Flavored water", "Carbon dioxide gas", "The bubbles", "The bottle cap"],
      correct: 0,
      explanation: "Flavored water has the larger volume and dissolves the carbon dioxide."
    },
    {
      question: "You stir chocolate syrup into a glass of milk. What is the milk?",
      options: ["The solvent", "The solute", "The filter", "The crystal"],
      correct: 0,
      explanation: "Milk has the larger volume, so it is the solvent. The syrup you add is the solute."
    },
    {
      question: "You stir chocolate syrup into a glass of milk. What is the syrup?",
      options: ["The solute", "The solvent", "The screen", "The element"],
      correct: 0,
      explanation: "The syrup is what YOU add, so it is the solute."
    },
    {
      question: "Vitamin C is added to apple juice to make preserved apple juice. Which is the solute?",
      options: ["Vitamin C", "Apple juice", "The bottle", "The label"],
      correct: 0,
      explanation: "Vitamin C (ascorbic acid) is added and dissolved, so it is the solute."
    },
    {
      question: "What is another name for the vitamin C added to apple juice?",
      options: ["Ascorbic acid", "Sucrose", "Carbon dioxide", "Sodium chloride"],
      correct: 0,
      explanation: "The slide labels vitamin C as ascorbic acid."
    },
    {
      question: "In fruit punch made with water and fruit flavoring, what is the water?",
      options: ["The solvent", "The solute", "The filter", "The mixture"],
      correct: 0,
      explanation: "Water dissolves the fruit flavoring, so water is the solvent."
    },
    {
      question: "Sparkling water is made from water and carbon dioxide. Which is the solute?",
      options: ["Carbon dioxide", "Water", "The glass", "Ice"],
      correct: 0,
      explanation: "Carbon dioxide is dissolved in the water, so it is the solute."
    },
    {
      question: "Maya stirs 1 spoonful of lemonade powder into a big pitcher of water, and it dissolves. Which is correct?",
      options: ["Powder is the solute; water is the solvent", "Water is the solute; powder is the solvent", "Powder is the solution; water is the solute", "Water is the filter; powder is the solvent"],
      correct: 0,
      explanation: "Maya adds the powder, so it is the solute. The water has the larger volume, so it is the solvent."
    },
    // --- Separating mixtures ---
    {
      question: "What tool did the class try first to separate the lab mixtures?",
      options: ["A screen", "A magnet", "A thermometer", "A timer"],
      correct: 0,
      explanation: "Each team got a screen and used it to filter each mixture."
    },
    {
      question: "Which would a screen catch most easily?",
      options: ["Gravel", "Dissolved salt", "Water", "Dissolved sugar"],
      correct: 0,
      explanation: "Gravel pieces are too big to pass through the holes in a screen."
    },
    {
      question: "How is a filter different from an ordinary screen?",
      options: ["Its holes are much smaller", "Its holes are much bigger", "It has no holes", "It only works on gravel"],
      correct: 0,
      explanation: "A filter is a fine-mesh screen with holes too small to see with your plain eye."
    },
    {
      question: "A fine powder slips through a screen with the water. What is the best tool to try next?",
      options: ["A filter", "A screen with bigger holes", "A timer", "A bigger cup"],
      correct: 0,
      explanation: "A filter has much smaller holes, so it can catch a fine powder."
    },
    {
      question: "Which everyday item shows filtering?",
      options: ["A coffee filter", "A measuring jug", "A kitchen timer", "A candy cane"],
      correct: 0,
      explanation: "A coffee filter holds back the coffee grounds and lets the liquid through."
    },
    {
      question: "How could you get the salt back out of salt water?",
      options: ["Let the water evaporate", "Pour it through a screen", "Pick it out with your fingers", "Stir it faster"],
      correct: 0,
      explanation: "When the water evaporates from the dish, the salt stays behind."
    },
    {
      question: "Why won't a screen separate dissolved salt from water?",
      options: ["The salt pieces are too tiny to catch", "The salt pieces are too big", "The salt is no longer there", "The screen melts in salt water"],
      correct: 0,
      explanation: "Dissolved salt has broken into very tiny pieces that pass right through a screen."
    },
    // --- Candy cane lab ---
    {
      question: "In the candy cane lab, what was different about the two cups?",
      options: ["The temperature of the water", "The amount of water", "The size of the candy", "The time the candy went in"],
      correct: 0,
      explanation: "One cup had cool water and the other had warm water. Everything else stayed the same."
    },
    {
      question: "What is the INDEPENDENT variable in the candy cane lab?",
      options: ["Water temperature", "How quickly the candy dissolves", "Size of the candy piece", "Amount of water"],
      correct: 0,
      explanation: "The independent variable is what you change on purpose: the water temperature."
    },
    {
      question: "What is the DEPENDENT variable in the candy cane lab?",
      options: ["How quickly the candy dissolves", "Water temperature", "Amount of water", "Type of cup"],
      correct: 0,
      explanation: "The dependent variable is what you measure: how quickly the candy dissolves."
    },
    {
      question: "Why did both cups need matching candy cane pieces?",
      options: ["To keep the test fair", "To make the water colder", "To make the candy taste better", "To make the timer run faster"],
      correct: 0,
      explanation: "Candy size is a controlled variable. If the sizes differed, you couldn't tell whether temperature made the difference."
    },
    {
      question: "How much water went into each cup in the candy cane lab?",
      options: ["100 mL", "5 mL", "50 mL", "1,000 mL"],
      correct: 0,
      explanation: "Each cup got 100 mL of water, the same amount in both."
    },
    {
      question: "About how warm was the WARM water supposed to be?",
      options: ["35–40 °C", "15–20 °C", "0–5 °C", "90–100 °C"],
      correct: 0,
      explanation: "The warm water was about 35–40 °C. The cool water was about 15–20 °C."
    },
    {
      question: "Which tool did you use to check that one cup was cool and the other was warm?",
      options: ["A thermometer", "A timer", "A measuring jug", "A screen"],
      correct: 0,
      explanation: "A thermometer measures temperature."
    },
    {
      question: "After adding the candy and starting the timer, what should you NOT do?",
      options: ["Stir the water", "Watch the cups", "Record changes", "Compare the two cups"],
      correct: 0,
      explanation: "The directions say: start the timer, and do not stir."
    },
    {
      question: "What is the longest you watch the candy cane cups?",
      options: ["10 minutes", "1 minute", "30 minutes", "2 hours"],
      correct: 0,
      explanation: "Keep watching for up to ten minutes."
    },
    {
      question: "Some solid candy is still in a cup after ten minutes. What should you do?",
      options: ["Record that some solid remains", "Leave that cup out of your results", "Write that it all dissolved", "Take it out and taste it"],
      correct: 0,
      explanation: "If some solid remains after ten minutes, record that too. Scientists record what really happened."
    },
    {
      question: "In the candy cane lab, the candy is dissolving in water. What is the water?",
      options: ["The solvent", "The solute", "The filter", "The evidence"],
      correct: 0,
      explanation: "The water causes the candy to dissolve, so it is the solvent. The candy is the solute."
    },
    {
      question: "Which is a good observation to record during the candy cane lab?",
      options: ["\"The candy is smaller.\"", "\"Candy canes are the best treat.\"", "\"I hope the lab ends soon.\"", "\"My partner likes winter.\""],
      correct: 0,
      explanation: "An observation tells what you see happening, such as the candy getting smaller."
    },
    {
      question: "Which safety rule goes with the candy cane lab?",
      options: ["Let an adult handle the warm water", "Taste the candy first", "Drink the water at the end", "Stir with your fingers"],
      correct: 0,
      explanation: "Do not taste anything, and let an adult handle the warm water."
    }
  ],

  skills: [
    {
      key: "solutions-dissolving",
      label: "Solutions & dissolving",
      remember: "Solution = a mixture of two or more substances in which all the parts are mixed evenly. You can't see the separate parts. Dissolve = a substance breaks up from larger crystals or groups of molecules into much smaller groups or individual molecules after mixing with another substance. The substance is still there!",
      workedExample: "Salt + water → stir → salt breaks into tiny pieces → spreads evenly = salt water (a solution)"
    },
    {
      key: "solute-solvent",
      label: "Solute vs. solvent",
      remember: "SolUte = what YOU add that is being dissolved (often a solid, but can be a liquid or gas). SolVent = usually the larger Volume; it causes the solute to dissolve (usually a liquid).",
      workedExample: "Sweetened tea → you add sugar = solute · tea has the larger volume = solvent\nSoda → carbon dioxide = solute · flavored water = solvent"
    },
    {
      key: "separating-mixtures",
      label: "Screening, filtering & evaporating",
      remember: "Screen = catches big pieces like gravel. Filter = a fine-mesh screen with holes too small to see with your plain eye; it can catch a fine powder. Evaporating = the water leaves and the dissolved salt stays in the dish.",
      workedExample: "Gravel + water → screen\nPowder + water → filter\nSalt + water → evaporating dish"
    },
    {
      key: "candy-cane-lab",
      label: "The Disappearing Candy Cane lab",
      remember: "Question: does water temperature affect how quickly a candy cane dissolves? Change: temperature (cool about 15–20 °C, warm about 35–40 °C). Measure: how quickly it dissolves. Keep the same: 100 mL of water, matching candy pieces, same start time, no stirring. Watch up to 10 minutes. Don't taste, and let an adult handle the warm water.",
      workedExample: "Predict → add water and take temperatures → add candy to both cups at the same time → time and record → compare → conclusion with evidence"
    }
  ]
};
