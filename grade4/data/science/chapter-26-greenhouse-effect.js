/* ==========================================================
   Science Chapter 26 — The Greenhouse Effect
   Earth's Systems unit, the last atmosphere lab. Follows Chapter 25.
   Built from: "Atmosphere - Greenhouse Effect" (Fri 12/11): Do Now,
   Einstein Wonders ("What is the greenhouse effect?"), "What would
   happen if our planet did NOT have an atmosphere?", the Greenhouse
   Effect Lab sheet (question, materials, procedure, hypothesis,
   variables, results table, conclusion), the 4-step Greenhouse
   Effect diagram, the NASA Greenhouse Effect slide, and the A–E
   Climate Zones slide.
   And "Atmosphere - Greenhouse Effect Lab part 2" (Mon 12/14):
   reread the lab (no "it" or "stuff", be specific), make a line plot
   graph (plot points, connect with a ruler, label x and y axes,
   title), Einstein Wonders ("What is climate change and how are
   humans affecting it?") and the cause-and-effect slide.
   The lab's variable blanks and results are not filled in on the
   slides. The variables and expected result here follow from the
   lab setup and the greenhouse-effect slides, and are flagged in
   the review notes.
   Skipped: the Chemistry homework pages (States of Matter, Physical
   Changes, Mixtures, Solutions; due 12/18). They start the next
   tab, Chemistry, and will be built when those lessons arrive.
   ========================================================== */

export const chapter = {
  id: "chapter-26-greenhouse-effect",
  name: "The Greenhouse Effect",
  shortName: "Greenhouse Effect",

  studyGuideHtml: `
    <h2>🌡️ The Greenhouse Effect</h2>
    <p><strong>Einstein Wonders:</strong> what is the <strong>greenhouse effect</strong>? Before starting our next tab, <strong>Chemistry</strong>, we did one last atmosphere lab to find out what would happen if our planet did <strong>NOT</strong> have an atmosphere. Then we graphed our data and learned how the greenhouse effect connects to <strong>climate change</strong>.</p>

    <div class="study-guide">
      <div class="sg-row">
        <span class="sg-label">The Greenhouse Effect Lab 🧪</span>
        <div class="sg-def">
          <strong>Question:</strong> What is the Greenhouse Effect?<br>
          We <strong>simulated two planets</strong>:<br>
          • <strong>Planet A</strong> has an <strong>atmosphere</strong> (the container covered with a plastic bag).<br>
          • <strong>Planet B</strong> does <strong>not</strong> have an atmosphere (the container with no cover).<br>
          <strong>Materials:</strong> 2 containers with <strong>equal amounts of soil</strong>, 2 thermometers, a timer, a light bulb / heat source (<strong>do NOT use an LED bulb!</strong>), and a gallon-size plastic bag.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Procedure 📝</span>
        <div class="sg-def">
          1. Fill two containers with soil.<br>
          2. Place the thermometers <strong>IN</strong> the atmosphere of each cup.<br>
          3. Place the plastic bag over the top of <strong>only one</strong> container.<br>
          4. Take the temperature of each atmosphere <strong>without the light on</strong>. (This is the <strong>start</strong> reading.)<br>
          5. Place both containers near a light source that <strong>creates heat</strong>. An LED bulb will <strong>not</strong> work!<br>
          6. <strong>Turn ON the light.</strong><br>
          7. Set the timer for <strong>5 minutes</strong> and take a reading. Record. Repeat until time runs out.<br>
          The results table records the temperature in <strong>degrees Celsius</strong>: <strong>start</strong>, then <strong>Reading #1 to Reading #5</strong>, for the uncovered bowl and the bowl with plastic wrap.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Hypothesis &amp; variables 🔬</span>
        <div class="sg-def" style="background:#E3F2FD; border-left-color: var(--primary-blue);">
          <strong>Hypothesis / Prediction:</strong> "I predict ______ because ______."<br>
          • <strong>Independent variable</strong> (the variable I am changing): whether the container has an <strong>atmosphere</strong>, the plastic bag cover, or <strong>not</strong>.<br>
          • <strong>Dependent variable</strong> (the measured data): the <strong>temperature</strong> (in °C) inside each container.<br>
          • <strong>Controlled variables</strong> (things kept the same): for example, the <strong>same amount of soil</strong>, the same kind of container, the <strong>same light source</strong>, and the <strong>same 5-minute timing</strong> between readings.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Conclusion: which heated faster? 🤔</span>
        <div class="sg-def" style="background:#FFF9C4;">
          The conclusion asks: <strong>which heated faster, and why?</strong> Write it as "I noticed ______ because ______."<br>
          The covered container (<strong>Planet A</strong>) is our model of a planet <strong>with an atmosphere</strong>. Like greenhouse gases, the plastic <strong>traps the heat</strong>, so Planet A should get <strong>warmer</strong> than Planet B, which has nothing to hold its heat in.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Be specific! 🚫 "it" 🚫 "stuff"</span>
        <div class="sg-def">
          Reread your lab and make sure it has <strong>detail</strong>:<br>
          • Check that <strong>nothing is left blank</strong>.<br>
          • Take out <strong>pronouns</strong> like "<strong>it</strong>". Take out "<strong>stuff</strong>".<br>
          • <strong>Be specific!</strong> Not "It got hotter." Instead: "The container with the plastic bag got hotter."
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Make your line plot graph 📈</span>
        <div class="sg-def" style="background:#E8F5E9;">
          • <strong>Plot each data point</strong> and <strong>connect them with a ruler</strong>.<br>
          • <strong>Label the x and y axis.</strong><br>
          • <strong>Decide on a title.</strong><br>
          The class example (from the Land and Water Lab) put <strong>"Minutes under heat"</strong> on the <strong>x-axis</strong> (start, 5, 10, 15, 20, 25 min) and <strong>"Temperature (in Celsius)"</strong> on the <strong>y-axis</strong>, with one colored line for each container and a <strong>key</strong> showing which color is which.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">The Greenhouse Effect in 4 steps ☀️</span>
        <div class="sg-def" style="background:#FFEBEE;">
          1. <strong>Sunlight reaches Earth.</strong><br>
          2. Some energy is <strong>reflected into space</strong>.<br>
          3. Some is <strong>absorbed</strong> and <strong>re-radiated as heat</strong>.<br>
          4. <strong>Most of the heat is absorbed by greenhouse gases</strong>, warming the Earth.<br>
          Remember from Chapter 17: the <strong>water vapor</strong> in the troposphere adds to the greenhouse effect, which <strong>traps the heat of the sun close to Earth's surface</strong> and keeps our planet warm.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Good AND bad 🌍</span>
        <div class="sg-def">
          • The greenhouse effect <strong>makes the Earth warm enough to live on</strong>, BUT<br>
          • the <strong>more greenhouse gases</strong> in the atmosphere, the <strong>more warming</strong> there is.<br>
          • The <strong>most concerning</strong> greenhouse gas is <strong>carbon dioxide (CO₂)</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Climate change: cause and effect ➡️</span>
        <div class="sg-def" style="background:#F3E5F5;">
          <strong>Einstein Wonders:</strong> what is climate change, and how are humans affecting it?<br>
          • <strong>Cause:</strong> our globe is <strong>warming</strong>.<br>
          • <strong>Effect:</strong> <strong>climate change</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Climate zones A–E 🗺️</span>
        <div class="sg-def" style="background:#E3F2FD;">
          A slide from NOAA sorts the world into 5 climate zones:<br>
          • <strong>A: Tropical</strong> — <strong>hot and humid</strong>. Average temperatures greater than <strong>64°F (18°C)</strong> year-round and more than <strong>59 inches</strong> of precipitation each year.<br>
          • <strong>B: Dry</strong> — <strong>very little precipitation</strong> or moisture in the air.<br>
          • <strong>C: Temperate</strong> — <strong>warm and humid summers</strong> with thunderstorms and <strong>mild winters</strong>.<br>
          • <strong>D: Continental</strong> — warm to cool summers and <strong>very cold winters</strong>, with snowstorms, strong winds, and temperatures that can drop below <strong>-22°F (-30°C)</strong>.<br>
          • <strong>E: Polar</strong> — <strong>extremely cold</strong>. Even in summer, temperatures are less than <strong>50°F (10°C)</strong>.<br>
          On the globe, <strong>Tropical</strong> is around the <strong>equator</strong> and <strong>Polar</strong> is at the <strong>top and bottom</strong>.
        </div>
      </div>
    </div>

    <div class="highlight">
      <strong>Common mistake:</strong> Thinking the greenhouse effect is only bad. Without it, Earth wouldn't be <strong>warm enough to live on</strong>! The problem is having <strong>too many</strong> greenhouse gases: the more greenhouse gases, the more warming. Another one: in the lab, the plastic bag is the <strong>atmosphere</strong>, so the covered container is <strong>Planet A</strong>, not Planet B.
    </div>

    <div class="fun-fact">
      <span>💡</span>
      <div><strong>Einstein Wonders:</strong> Why do you need a bulb that gets hot, and not an LED? Because the lab is testing how an atmosphere traps <strong>heat</strong>. An LED bulb makes light without much heat, so neither "planet" would warm up and there'd be nothing to compare!</div>
    </div>
  `,

  miniCheck: [
    {
      question: "In the Greenhouse Effect Lab, which \"planet\" has an atmosphere?",
      options: ["Planet A, the container covered with a plastic bag", "Planet B, the container with no cover", "Both containers", "Neither container"],
      correct: 0,
      explanation: "Planet A has an atmosphere, which is the plastic bag over the top. Planet B does not."
    },
    {
      question: "What does the greenhouse effect do for Earth?",
      options: ["Makes Earth warm enough to live on", "Makes Earth freezing cold", "Blocks all sunlight from reaching Earth", "Removes all the air from Earth"],
      correct: 0,
      explanation: "Greenhouse gases absorb heat, which makes the Earth warm enough to live on."
    },
    {
      question: "Which greenhouse gas did the class learn is the most concerning?",
      options: ["Carbon dioxide (CO₂)", "Oxygen", "Nitrogen", "Helium"],
      correct: 0,
      explanation: "The slide says the most concerning greenhouse gas is carbon dioxide (CO₂)."
    },
    {
      question: "Why can't you use an LED bulb in the Greenhouse Effect Lab?",
      options: ["It doesn't create enough heat", "It is too bright", "It uses too much water", "It makes the soil wet"],
      correct: 0,
      explanation: "The lab needs a light source that creates heat. An LED bulb will not work."
    },
    {
      question: "In the climate change cause-and-effect slide, what is the CAUSE?",
      options: ["Our globe is warming", "Climate change", "Snowstorms", "Earth has no atmosphere"],
      correct: 0,
      explanation: "Cause: our globe is warming. Effect: climate change."
    }
  ],

  chapterQuiz: [
    // --- The lab setup ---
    {
      question: "What question does the Greenhouse Effect Lab try to answer?",
      options: ["What is the Greenhouse Effect?", "Does land or water heat faster?", "How high will a ball bounce?", "How salty is the ocean?"],
      correct: 0,
      explanation: "The lab's question is: What is the Greenhouse Effect?"
    },
    {
      question: "In the lab, what are the two containers pretending to be?",
      options: ["Two planets", "Two oceans", "Two clouds", "Two mountains"],
      correct: 0,
      explanation: "We simulated two planets: Planet A with an atmosphere and Planet B without one."
    },
    {
      question: "What is used as the \"atmosphere\" in the lab?",
      options: ["A gallon-size plastic bag", "A cup of water", "A thermometer", "A timer"],
      correct: 0,
      explanation: "The plastic bag placed over one container acts as that planet's atmosphere."
    },
    {
      question: "What goes inside both containers?",
      options: ["Equal amounts of soil", "Soil in one, water in the other", "Ice", "Nothing at all"],
      correct: 0,
      explanation: "Both containers get equal amounts of soil, so the soil is the same for both planets."
    },
    {
      question: "How many thermometers does the lab use?",
      options: ["2", "1", "3", "5"],
      correct: 0,
      explanation: "The materials list has 2 thermometers, one for each container."
    },
    {
      question: "Where do you place the thermometers?",
      options: ["IN the atmosphere of each cup", "Under the table", "Only in the uncovered cup", "Next to the light bulb"],
      correct: 0,
      explanation: "Step 2: place the thermometers IN the atmosphere of each cup."
    },
    {
      question: "How many containers get the plastic bag over the top?",
      options: ["Only one", "Both", "Neither", "Three"],
      correct: 0,
      explanation: "Step 3: place the plastic bag over the top of only one container."
    },
    {
      question: "When do you take the first (start) temperature?",
      options: ["Before the light is turned on", "After 25 minutes", "After the bag is removed", "Only at the very end"],
      correct: 0,
      explanation: "Step 4: take the temperature of each atmosphere without the light on. That's the start reading."
    },
    {
      question: "How often do you take a reading after the light is on?",
      options: ["Every 5 minutes", "Every 1 minute", "Every hour", "Only once"],
      correct: 0,
      explanation: "Step 7: set the timer for 5 minutes, take a reading, record, and repeat."
    },
    {
      question: "Which light source should you NOT use for this lab?",
      options: ["An LED bulb", "A heat lamp", "A light bulb that gets warm", "Any heat source that makes light"],
      correct: 0,
      explanation: "The light source must create heat. An LED bulb will not work."
    },
    {
      question: "What unit is the temperature recorded in on the results table?",
      options: ["Degrees Celsius", "Inches", "Grams", "Liters"],
      correct: 0,
      explanation: "The results table says: Temperature in degrees Celsius."
    },
    {
      question: "Besides the start, how many readings does the results table have for each container?",
      options: ["5", "2", "10", "1"],
      correct: 0,
      explanation: "The table has a start column, then Reading #1 through Reading #5."
    },

    // --- Variables & conclusion ---
    {
      question: "What is the independent variable (the variable I am changing) in the Greenhouse Effect Lab?",
      options: ["Whether the container has an atmosphere (the plastic bag) or not", "The temperature", "The amount of soil", "The timer"],
      correct: 0,
      explanation: "We change whether there's an atmosphere: one container gets the plastic bag and the other doesn't."
    },
    {
      question: "What is the dependent variable (the measured data) in the lab?",
      options: ["The temperature inside each container", "The plastic bag", "The kind of light bulb", "The amount of soil"],
      correct: 0,
      explanation: "We measure the temperature with the thermometers. That's the dependent variable."
    },
    {
      question: "Which of these is a controlled variable (kept the same) in the lab?",
      options: ["The amount of soil in each container", "Whether there is a plastic bag", "The temperature readings", "Which container gets warmer"],
      correct: 0,
      explanation: "Both containers get equal amounts of soil, so the amount of soil is kept the same."
    },
    {
      question: "Why do both containers sit near the same light source?",
      options: ["So the light is a controlled variable and the test is fair", "So the bags melt", "So one container stays dark", "So we don't need thermometers"],
      correct: 0,
      explanation: "Keeping the light the same for both makes it a controlled variable. Then only the atmosphere is different."
    },
    {
      question: "Which container should get warmer in the Greenhouse Effect Lab?",
      options: ["Planet A, covered with the plastic bag", "Planet B, with no cover", "They always stay at exactly the same temperature", "Neither one changes at all"],
      correct: 0,
      explanation: "The plastic bag acts like an atmosphere and traps heat, so the covered container should warm up more."
    },
    {
      question: "What does the lab's Conclusion ask you to explain?",
      options: ["Which heated faster, and why", "How much the soil weighs", "What color the bag is", "How long the bulb lasts"],
      correct: 0,
      explanation: "The Conclusion asks: which heated faster, and why? Write \"I noticed ___ because ___.\""
    },
    {
      question: "Which sentence follows the teacher's rule to be specific in a lab write-up?",
      options: ["The container with the plastic bag got hotter.", "It got hotter.", "The stuff got hot.", "It was warmer than the other stuff."],
      correct: 0,
      explanation: "Take out \"it\" and \"stuff\" and name exactly what you mean."
    },
    {
      question: "Which words did the teacher say to take out of your lab write-up?",
      options: ["\"It\" and \"stuff\"", "\"Temperature\" and \"Celsius\"", "\"Planet\" and \"atmosphere\"", "\"Because\" and \"predict\""],
      correct: 0,
      explanation: "Reread your lab and take out pronouns like \"it\" and vague words like \"stuff\". Be specific!"
    },

    // --- Graphing ---
    {
      question: "What kind of graph did the class make for the Greenhouse Effect Lab data?",
      options: ["A line plot graph", "A pie chart", "A pictograph", "No graph"],
      correct: 0,
      explanation: "Part 2 of the lab: today we are making a line plot graph."
    },
    {
      question: "How should you connect the data points on your line plot graph?",
      options: ["With a ruler", "Freehand squiggles", "With a compass", "Don't connect them"],
      correct: 0,
      explanation: "Plot each data point and connect them with a ruler."
    },
    {
      question: "Which is NOT one of the graphing steps from class?",
      options: ["Leave the axes unlabeled", "Plot each data point", "Label the x and y axis", "Decide on a title"],
      correct: 0,
      explanation: "You always label the x and y axis. The steps were: plot points, connect with a ruler, label both axes, decide on a title."
    },
    {
      question: "On the class example graph, what was on the x-axis?",
      options: ["Minutes under heat", "Temperature in Celsius", "Amount of soil", "Planet names"],
      correct: 0,
      explanation: "Time (minutes under heat) went across the x-axis, and temperature went up the y-axis."
    },
    {
      question: "On the class example graph, what was on the y-axis?",
      options: ["Temperature (in Celsius)", "Minutes under heat", "The key", "The title"],
      correct: 0,
      explanation: "The y-axis (up and down) showed temperature in Celsius."
    },

    // --- The greenhouse effect ---
    {
      question: "What is step 1 of the greenhouse effect?",
      options: ["Sunlight reaches Earth", "Greenhouse gases absorb heat", "Energy is reflected into space", "Heat is re-radiated"],
      correct: 0,
      explanation: "Step 1: sunlight reaches Earth."
    },
    {
      question: "In step 2 of the greenhouse effect, what happens to some of the sun's energy?",
      options: ["It is reflected into space", "It turns into water", "It becomes carbon dioxide", "It stays inside the Sun"],
      correct: 0,
      explanation: "Step 2: some energy is reflected into space."
    },
    {
      question: "In step 3, some energy is absorbed by Earth and then…",
      options: ["re-radiated as heat", "turned into ice", "reflected into space", "changed into soil"],
      correct: 0,
      explanation: "Step 3: some is absorbed and re-radiated as heat."
    },
    {
      question: "What absorbs most of the heat and warms the Earth?",
      options: ["Greenhouse gases", "The oceans' salt", "The Moon", "Clouds of dust in space"],
      correct: 0,
      explanation: "Step 4: most of the heat is absorbed by greenhouse gases, warming the Earth."
    },
    {
      question: "Put the greenhouse effect in order: which comes LAST?",
      options: ["Greenhouse gases absorb most of the heat, warming Earth", "Sunlight reaches Earth", "Some energy is reflected into space", "Some energy is absorbed by Earth"],
      correct: 0,
      explanation: "The order is: sunlight reaches Earth → some reflects into space → some is absorbed and re-radiated as heat → greenhouse gases absorb most of that heat."
    },
    {
      question: "What happens when there are MORE greenhouse gases in the atmosphere?",
      options: ["There is more warming", "There is more cooling", "Nothing changes", "The atmosphere disappears"],
      correct: 0,
      explanation: "The more greenhouse gases in the atmosphere, the more warming there is."
    },
    {
      question: "Is the greenhouse effect good or bad for Earth?",
      options: ["Good and bad: it keeps Earth warm enough to live on, but too many greenhouse gases cause more warming", "Only bad", "Only good, no matter how many greenhouse gases there are", "It has no effect on Earth"],
      correct: 0,
      explanation: "It makes the Earth warm enough to live on, BUT more greenhouse gases means more warming."
    },
    {
      question: "Which layer's water vapor adds to the greenhouse effect?",
      options: ["Troposphere", "Mesosphere", "Thermosphere", "Exosphere"],
      correct: 0,
      explanation: "From Chapter 17: the troposphere's water vapor adds to the greenhouse effect, trapping the sun's heat near Earth's surface."
    },
    {
      question: "What is the chemical formula for carbon dioxide?",
      options: ["CO₂", "H₂O", "O₂", "NaCl"],
      correct: 0,
      explanation: "Carbon dioxide is written CO₂. It's the most concerning greenhouse gas."
    },

    // --- Climate change ---
    {
      question: "In the cause-and-effect slide, what is the EFFECT of our globe warming?",
      options: ["Climate change", "More oxygen", "A thinner Moon", "Shorter days"],
      correct: 0,
      explanation: "Cause: our globe is warming. Effect: climate change."
    },
    {
      question: "In a cause and effect, which comes first?",
      options: ["The cause", "The effect", "They happen with no connection", "Neither one"],
      correct: 0,
      explanation: "The cause makes the effect happen. Our globe warming (cause) leads to climate change (effect)."
    },

    // --- Climate zones A–E ---
    {
      question: "Which climate zone is hot and humid, with more than 59 inches of precipitation each year?",
      options: ["A: Tropical", "B: Dry", "D: Continental", "E: Polar"],
      correct: 0,
      explanation: "Tropical climates are hot and humid, average over 64°F (18°C) year-round, and get more than 59 inches of precipitation a year."
    },
    {
      question: "Which climate zone has very little precipitation or moisture in the air?",
      options: ["B: Dry", "A: Tropical", "C: Temperate", "E: Polar"],
      correct: 0,
      explanation: "Dry climates have very little precipitation or moisture in the air."
    },
    {
      question: "Which climate zone has warm, humid summers with thunderstorms and mild winters?",
      options: ["C: Temperate", "D: Continental", "E: Polar", "B: Dry"],
      correct: 0,
      explanation: "Temperate climates have warm and humid summers with thunderstorms, and mild winters."
    },
    {
      question: "Which climate zone has very cold winters with snowstorms and temperatures that can drop below -22°F (-30°C)?",
      options: ["D: Continental", "A: Tropical", "C: Temperate", "B: Dry"],
      correct: 0,
      explanation: "Continental climates have warm to cool summers and very cold winters that can drop below -22°F (-30°C)."
    },
    {
      question: "In the Polar climate zone, how warm does it get even in summer?",
      options: ["Less than 50°F (10°C)", "More than 64°F (18°C)", "About 100°F", "Exactly 32°F every day"],
      correct: 0,
      explanation: "Polar climates are extremely cold. Even in summer, temperatures are less than 50°F (10°C)."
    },
    {
      question: "On the climate zone globe, where is the Tropical zone found?",
      options: ["Around the equator", "At the North Pole", "At the South Pole", "Only on mountaintops"],
      correct: 0,
      explanation: "The Tropical zone wraps around the equator. Polar is at the top and bottom of the globe."
    }
  ],

  skills: [
    {
      key: "greenhouse-lab",
      label: "The Greenhouse Effect Lab",
      remember: "Two containers with equal amounts of soil simulate two planets. Planet A has an atmosphere (a plastic bag over the top); Planet B doesn't. Thermometers go IN each cup's atmosphere. Take a start reading with the light off, then turn on a light that creates heat (not an LED) and read every 5 minutes, in °C. IV = atmosphere or not; DV = temperature; CVs = same soil, containers, light and timing. The covered container traps heat like an atmosphere.",
      workedExample: "Planet A = bag (atmosphere) → traps heat → warmer\nPlanet B = no bag → no atmosphere\nIV: bag or no bag · DV: temperature (°C) · CV: same soil, same light"
    },
    {
      key: "greenhouse-lab-writeup-graph",
      label: "Writing up the lab & making a line plot",
      remember: "Reread your lab: nothing blank, no \"it\" or \"stuff\", be specific. Conclusion: \"I noticed ___ because ___\" (which heated faster, and why). Line plot graph: plot each data point, connect them with a ruler, label the x and y axis, and decide on a title. Time (minutes under heat) goes on the x-axis; temperature (°C) goes on the y-axis; a key shows which line is which.",
      workedExample: "\"It got hotter.\" ❌ → \"The container with the plastic bag got hotter.\" ✅\nx-axis: minutes under heat · y-axis: temperature (°C)"
    },
    {
      key: "greenhouse-effect-steps",
      label: "The greenhouse effect & climate change",
      remember: "1. Sunlight reaches Earth. 2. Some energy is reflected into space. 3. Some is absorbed and re-radiated as heat. 4. Most of the heat is absorbed by greenhouse gases, warming Earth. It makes Earth warm enough to live on, BUT the more greenhouse gases, the more warming. The most concerning is carbon dioxide (CO₂). Cause: our globe is warming → Effect: climate change.",
      workedExample: "Sun → Earth → some reflects to space → some becomes heat → greenhouse gases absorb it → Earth warms\nMore CO₂ → more warming"
    },
    {
      key: "climate-zones-a-e",
      label: "Climate zones A–E",
      remember: "A: Tropical — hot and humid, over 64°F (18°C) year-round, more than 59 inches of precipitation a year. B: Dry — very little precipitation or moisture. C: Temperate — warm, humid summers with thunderstorms and mild winters. D: Continental — warm to cool summers, very cold winters (can drop below -22°F / -30°C). E: Polar — extremely cold; even summer is under 50°F (10°C).",
      workedExample: "Rainy and hot near the equator → A: Tropical\nSnowstorms, below -22°F in winter → D: Continental\nUnder 50°F even in summer → E: Polar"
    }
  ]
};
