/* ==========================================================
   Science Chapter 27 — Chemistry: Matter, Elements & Mixtures
   First chapter of the Chemistry tab. Follows Chapter 26.
   Built from: "Chemistry 2026 day 1" (Tue 12/15): "The Basis of it
   ALL!" (matter or energy), "Elements" (92 naturally occurring
   elements, atoms), "What is Chemistry?", "What's the Matter?"
   (mass and volume, tiny particles, atom = smallest unit of matter,
   atom diagram), Einstein Wonders ("What is a mixture and how do we
   separate them?"), the All Matter tree (pure substances → element /
   compound; mixtures → homogeneous / heterogeneous), the Mixture
   slide, and the Mixture Lab (gravel, powder = diatomaceous earth,
   salt = sodium chloride; cups G, P, S; observation categories).
   Also uses the "Mixtures" page of the Chemistry homework packet
   (shown on the 12/11 slides, due 12/18) for the mixture definition
   and examples. The packet's States of Matter, Physical Changes and
   Solutions pages are left for when those lessons are taught.
   The slides give no written definitions for element, compound,
   homogeneous or heterogeneous; those rows describe the tree's
   particle pictures and are flagged in the review notes.
   Skipped: Do Now housekeeping (lab due, frog-name vote), the
   "Make your Graph!" slide (covered in Chapter 26), the notebook
   setup slides, and the "Matter Matters" video title slide.
   Extended from: "Chemistry 2026 day 2" (Wed 12/16): the Matter /
   Not Matter sort (sorted by the slide's own matter definition; the
   slide gives no answer key), the salt choice (epsom, table or rock),
   the 5 mL scoop, Part 2 (predict, add 50 mL water to each cup,
   observe the particles) and the Part 3 separation questions (to be
   done 12/17, so no answers are taught yet). Day 2 slides that repeat
   day 1 (Einstein Wonders, All Matter tree, Making Observations) and
   the "Stop / Generation Genius: Properties of Matter" video slide
   add nothing new.
   ========================================================== */

export const chapter = {
  id: "chapter-27-matter-mixtures",
  name: "Chemistry: Matter, Elements & Mixtures",
  shortName: "Matter & Mixtures",

  studyGuideHtml: `
    <h2>⚗️ Chemistry: Matter, Elements &amp; Mixtures</h2>
    <p>Our new tab is <strong>Chemistry</strong>! We learned what chemistry is, what <strong>matter</strong> is made of, and how all matter can be sorted into <strong>pure substances</strong> and <strong>mixtures</strong>. Then we sorted things into <strong>matter</strong> and <strong>not matter</strong> and worked through the <strong>Mixture Lab</strong>.</p>

    <div class="study-guide">
      <div class="sg-row">
        <span class="sg-label">The Basis of it ALL! 🌌</span>
        <div class="sg-def">
          Everything in the known universe can be put into one of <strong>two categories: matter or energy</strong>.<br>
          • <strong>Matter</strong> is the <strong>materials</strong> of the universe.<br>
          • <strong>Energy</strong> is the <strong>drive that makes things happen</strong>.<br>
          <strong>Chemistry</strong> is the study of the <strong>properties, relationships, and interactions of matter</strong> and the energy changes that result from chemical interactions.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">What is Chemistry? 🧪</span>
        <div class="sg-def" style="background:#E3F2FD; border-left-color: var(--primary-blue);">
          1. The <strong>identification</strong> of the <strong>substances</strong> in the Universe that make up <strong>matter</strong>.<br>
          2. Chemists study how <strong>substances react and change</strong> when they are <strong>combined</strong>. These are called <strong>"Chemical Reactions."</strong>
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">What's the Matter? Everything! ⚛️</span>
        <div class="sg-def">
          OK, not <em>quite</em> everything (energy isn't matter), but <strong>matter is</strong>:<br>
          • anything that has <strong>mass</strong> and <strong>volume</strong><br>
          • anything that is made of <strong>tiny particles</strong> and <strong>takes up space</strong><br>
          <strong>Atom:</strong> the <strong>smallest unit of matter</strong>. The atom diagram shows a <strong>nucleus</strong> in the middle (with <strong>protons</strong> and <strong>neutrons</strong>) and <strong>electrons</strong> moving around it.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Matter or Not Matter? 🦌</span>
        <div class="sg-def" style="background:#E0F7FA;">
          Sort things with the rule: does it have <strong>mass</strong> and <strong>volume</strong>, and is it made of <strong>tiny particles</strong> that <strong>take up space</strong>?<br>
          • <strong>Matter:</strong> carrot, water, dust, air, snowflake, reindeer, cookie. (Air counts! You can't see it, but it takes up space.)<br>
          • <strong>Not matter:</strong> hatred, Christmas spirit, energy. Feelings and ideas don't have mass or take up space, and <strong>energy</strong> is the drive that makes things happen, not a material.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Elements 🔬</span>
        <div class="sg-def" style="background:#FFF9C4;">
          All the matter in the universe is made of <strong>92 naturally occurring chemical elements</strong>.<br>
          • Some are <strong>familiar</strong>: sulfur, silver, hydrogen, and iron.<br>
          • Some are <strong>rare</strong>: erbium, gadolinium, and rhenium.<br>
          The 92 elements <strong>combine in various ways</strong> to form the great variety of substances in the universe.<br>
          Elements are made up of <strong>atoms</strong>: the smallest particles an element can be divided into and still <strong>keep its characteristics</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Sorting All Matter 🌳</span>
        <div class="sg-def" style="background:#E8F5E9;">
          <strong>All Matter</strong> splits into two groups:<br>
          • <strong>Pure Substances</strong> → <strong>Element</strong> or <strong>Compound</strong><br>
          • <strong>Mixtures</strong> → <strong>Homogeneous Mixture</strong> or <strong>Heterogeneous Mixture</strong><br>
          What the particle pictures show:<br>
          • <strong>Element:</strong> only <strong>one kind</strong> of particle.<br>
          • <strong>Compound:</strong> different particles <strong>joined together</strong>.<br>
          • <strong>Homogeneous mixture:</strong> different particles spread out <strong>evenly</strong> all through it.<br>
          • <strong>Heterogeneous mixture:</strong> different particles in <strong>clumps</strong>, <strong>not</strong> spread evenly.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">What is a mixture? 🥗</span>
        <div class="sg-def" style="background:#FFEBEE;">
          <strong>Mixture:</strong> <strong>different materials</strong> placed <strong>together</strong>, but <strong>each material keeps its own properties</strong> (<strong>no chemical reactions</strong>).<br>
          The homework packet says it this way: a combination of <strong>two or more substances</strong> in which the substances themselves are <strong>not changed</strong>. The substances go through a <strong>physical change</strong>, but their <strong>structure</strong> (the way the molecules are organized) stays the same.<br>
          Mixtures are almost everywhere:<br>
          • <strong>Sand</strong> = rocks and broken shells<br>
          • <strong>Soil</strong> = dirt and <strong>organic</strong> (living) materials<br>
          • <strong>Air</strong> = a mixture of different gases<br>
          • Mixed vegetables and a crunchy snack mix (from the slides)
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Separating mixtures ✂️</span>
        <div class="sg-def">
          <strong>Einstein Wonders:</strong> what is a mixture, and how do we separate them?<br>
          • <strong>Easy</strong> to separate: pick the pieces of fruit out of a <strong>fruit salad</strong>, or pull the raisins away from the nuts in <strong>trail mix</strong>.<br>
          • <strong>Hard</strong> to "undo": you can't easily separate the flour, butter, eggs, and sugar in <strong>cake batter</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">The Mixture Lab 🧫</span>
        <div class="sg-def" style="background:#F3E5F5;">
          We used <strong>3 substances</strong>:<br>
          • <strong>G</strong> = <strong>gravel</strong><br>
          • <strong>P</strong> = <strong>powder</strong> (<strong>diatomaceous earth</strong>)<br>
          • <strong>S</strong> = <strong>salt</strong> (<strong>sodium chloride</strong>)<br>
          Label three cups <strong>G, P, and S</strong> and place <strong>one scoop</strong> of each into its cup. Divide your notebook page into <strong>3 equal parts</strong> for <strong>3 observations</strong>.<br>
          You may <strong>feel</strong> each substance, but as always, <strong>DO NOT TASTE</strong> in the science lab!<br>
          <strong>Making observations:</strong> describe the <strong>color</strong>, <strong>texture</strong>, <strong>particle shape</strong>, <strong>particle size</strong>, and anything <strong>other</strong> you notice.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Mixture Lab, step by step 💧</span>
        <div class="sg-def" style="background:#E3F2FD; border-left-color: var(--primary-blue);">
          <strong>Part 1:</strong> As a team, choose your salt: <strong>epsom</strong>, <strong>table</strong>, or <strong>rock salt</strong>. Person #1 measures <strong>one scoop (5 mL)</strong> of each substance into its cup. Observe and describe each one.<br>
          <strong>Part 2:</strong> First <strong>predict</strong>: what might happen if we add water to each cup? Then measure <strong>50 mL of water</strong> for each cup (persons #2, 3 and 4). Observe and record: <strong>what do you notice about the particles now?</strong><br>
          <strong>Part 3 (next class):</strong> How could we separate these? How could we separate the <strong>gravel</strong> from the water? The <strong>powder</strong>? The <strong>salt</strong>?
        </div>
      </div>
    </div>

    <div class="highlight">
      <strong>Common mistake:</strong> Thinking that mixing things always makes something new. In a <strong>mixture</strong>, each material <strong>keeps its own properties</strong>: there are <strong>no chemical reactions</strong>. Rocks and shells are still rocks and shells in sand! Making something new by combining substances is a <strong>chemical reaction</strong>. Another one: <strong>energy</strong> is not matter. Matter has <strong>mass</strong> and <strong>volume</strong> and takes up space.
    </div>

    <div class="fun-fact">
      <span>💡</span>
      <div><strong>Einstein Wonders:</strong> Only 92 naturally occurring elements make up <strong>all</strong> the matter in the universe! They combine in different ways, kind of like how 26 letters make every word in a dictionary.</div>
    </div>
  `,

  miniCheck: [
    {
      question: "Everything in the known universe can be put into which two categories?",
      options: ["Matter or energy", "Solids or liquids", "Elements or atoms", "Plants or animals"],
      correct: 0,
      explanation: "Everything in the known universe is either matter or energy."
    },
    {
      question: "What is the smallest unit of matter?",
      options: ["An atom", "A grain of sand", "A mixture", "A compound"],
      correct: 0,
      explanation: "An atom is the smallest unit of matter."
    },
    {
      question: "Which describes a mixture?",
      options: ["Different materials placed together, each keeping its own properties", "Materials that react and turn into something new", "Only one kind of particle", "Pure energy with no mass"],
      correct: 0,
      explanation: "In a mixture, each material keeps its own properties. There are no chemical reactions."
    },
    {
      question: "In the Mixture Lab, what was in cup S?",
      options: ["Salt (sodium chloride)", "Sand", "Soil", "Sugar"],
      correct: 0,
      explanation: "The cups were G = gravel, P = powder (diatomaceous earth), and S = salt (sodium chloride)."
    },
    {
      question: "How many naturally occurring chemical elements make up all the matter in the universe?",
      options: ["92", "26", "12", "1,000"],
      correct: 0,
      explanation: "All matter in the universe is made of 92 naturally occurring chemical elements."
    }
  ],

  chapterQuiz: [
    // --- Matter, energy, chemistry ---
    {
      question: "What is matter?",
      options: ["The materials of the universe", "The drive that makes things happen", "Only things that are alive", "Only liquids"],
      correct: 0,
      explanation: "Matter is the materials of the universe. Energy is the drive that makes things happen."
    },
    {
      question: "What is energy?",
      options: ["The drive that makes things happen", "The materials of the universe", "The smallest unit of matter", "A kind of mixture"],
      correct: 0,
      explanation: "Energy is the drive that makes things happen."
    },
    {
      question: "Chemistry is the study of…",
      options: ["The properties, relationships, and interactions of matter", "Only the weather", "Only plants and animals", "Only numbers and shapes"],
      correct: 0,
      explanation: "Chemistry studies the properties, relationships, and interactions of matter, and the energy changes from chemical interactions."
    },
    {
      question: "What do chemists call it when substances react and change after being combined?",
      options: ["Chemical reactions", "Mixtures", "Observations", "Atoms"],
      correct: 0,
      explanation: "Chemists study how substances react and change when combined. These are chemical reactions."
    },
    {
      question: "One part of chemistry is the identification of what?",
      options: ["The substances in the Universe that make up matter", "The names of every planet", "The layers of the atmosphere", "The steps of the water cycle"],
      correct: 0,
      explanation: "Chemistry includes identifying the substances in the Universe that make up matter."
    },
    {
      question: "Matter is anything that has ____ and ____.",
      options: ["mass, volume", "color, smell", "energy, light", "heat, sound"],
      correct: 0,
      explanation: "Matter is anything that has mass and volume."
    },
    {
      question: "Matter is anything made of tiny particles that…",
      options: ["Takes up space", "Glows in the dark", "Is always alive", "Can never be touched"],
      correct: 0,
      explanation: "Matter is made of tiny particles and takes up space."
    },
    {
      question: "Which of these is NOT matter?",
      options: ["Energy", "A rock", "Water", "Air"],
      correct: 0,
      explanation: "Energy is the drive that makes things happen. It is not matter. Rocks, water and air all have mass and take up space."
    },
    {
      question: "The slide asks \"What's the Matter?\" and answers \"Everything!\" Why does it then say \"not quite everything\"?",
      options: ["Because energy is not matter", "Because rocks are not matter", "Because air is not matter", "Because water is not matter"],
      correct: 0,
      explanation: "Everything is matter or energy, so not quite everything is matter."
    },
    // --- Atoms & elements ---
    {
      question: "On the atom diagram, what is in the center of the atom?",
      options: ["The nucleus", "The electrons", "A mixture", "An element"],
      correct: 0,
      explanation: "The nucleus is in the center. It holds the protons and neutrons."
    },
    {
      question: "On the atom diagram, which two parts are inside the nucleus?",
      options: ["Protons and neutrons", "Electrons and protons", "Electrons and neutrons", "Atoms and elements"],
      correct: 0,
      explanation: "The nucleus holds protons and neutrons. Electrons move around the outside."
    },
    {
      question: "On the atom diagram, which part moves around outside the nucleus?",
      options: ["Electrons", "Protons", "Neutrons", "Compounds"],
      correct: 0,
      explanation: "Electrons are shown moving around the nucleus."
    },
    {
      question: "What are elements made up of?",
      options: ["Atoms", "Mixtures", "Energy only", "Gravel"],
      correct: 0,
      explanation: "Elements are made up of atoms."
    },
    {
      question: "An atom is the smallest particle an element can be divided into and still…",
      options: ["Keep its characteristics", "Turn into energy", "Become a mixture", "Change color"],
      correct: 0,
      explanation: "Atoms are the smallest particles an element can be divided into yet keep its characteristics."
    },
    {
      question: "Which of these is a FAMILIAR element from the slide?",
      options: ["Iron", "Erbium", "Gadolinium", "Rhenium"],
      correct: 0,
      explanation: "Familiar elements: sulfur, silver, hydrogen, and iron. Erbium, gadolinium and rhenium are rare."
    },
    {
      question: "Which of these is a RARE element from the slide?",
      options: ["Gadolinium", "Silver", "Hydrogen", "Sulfur"],
      correct: 0,
      explanation: "Rare elements: erbium, gadolinium, and rhenium."
    },
    {
      question: "How do 92 elements make so many different substances?",
      options: ["They combine in various ways", "They are each made of many mixtures", "They are each a different kind of energy", "They never combine"],
      correct: 0,
      explanation: "The 92 elements combine in various ways to form the great variety of substances in the universe."
    },
    // --- Sorting matter ---
    {
      question: "On the All Matter chart, matter splits into which two groups?",
      options: ["Pure substances and mixtures", "Solids and gases", "Atoms and energy", "Elements and energy"],
      correct: 0,
      explanation: "All matter splits into pure substances and mixtures."
    },
    {
      question: "Which two kinds of matter are PURE SUBSTANCES?",
      options: ["Element and compound", "Homogeneous and heterogeneous mixtures", "Gravel and salt", "Energy and atoms"],
      correct: 0,
      explanation: "Pure substances are elements and compounds."
    },
    {
      question: "Which two kinds of matter are MIXTURES?",
      options: ["Homogeneous and heterogeneous", "Element and compound", "Proton and neutron", "Matter and energy"],
      correct: 0,
      explanation: "Mixtures can be homogeneous or heterogeneous."
    },
    {
      question: "In the chart's pictures, which box shows only ONE kind of particle?",
      options: ["Element", "Compound", "Homogeneous mixture", "Heterogeneous mixture"],
      correct: 0,
      explanation: "The element picture shows only one kind of particle."
    },
    {
      question: "In the chart's pictures, which box shows different particles JOINED together?",
      options: ["Compound", "Element", "Homogeneous mixture", "Heterogeneous mixture"],
      correct: 0,
      explanation: "The compound picture shows different particles joined together."
    },
    {
      question: "In the chart's pictures, which mixture has its particles spread out EVENLY?",
      options: ["Homogeneous mixture", "Heterogeneous mixture", "Element", "Compound"],
      correct: 0,
      explanation: "In a homogeneous mixture, the particles are spread evenly all through it."
    },
    {
      question: "In the chart's pictures, which mixture has particles in CLUMPS, not spread evenly?",
      options: ["Heterogeneous mixture", "Homogeneous mixture", "Element", "Compound"],
      correct: 0,
      explanation: "In a heterogeneous mixture, the particles are in clumps and not spread evenly."
    },
    // --- Mixtures ---
    {
      question: "In a mixture, what happens to each material's properties?",
      options: ["Each material keeps its own properties", "They all turn into one new material", "They disappear", "They turn into energy"],
      correct: 0,
      explanation: "In a mixture, each material keeps its own properties."
    },
    {
      question: "Do chemical reactions happen in a mixture?",
      options: ["No, there are no chemical reactions", "Yes, always", "Only with salt", "Only in the dark"],
      correct: 0,
      explanation: "A mixture has no chemical reactions. Each material keeps its own properties."
    },
    {
      question: "The homework packet says a mixture is a combination of how many substances?",
      options: ["Two or more", "Exactly one", "Exactly 92", "None"],
      correct: 0,
      explanation: "A mixture is a combination of two or more substances in which the substances are not changed."
    },
    {
      question: "Sand is a mixture of what?",
      options: ["Rocks and broken shells", "Salt and water", "Dirt and organic materials", "Different gases"],
      correct: 0,
      explanation: "Sand is a mixture of rocks and broken shells, and they are still rocks and shells when mixed."
    },
    {
      question: "Soil is a mixture of dirt and ______ materials.",
      options: ["organic (living)", "metal", "plastic", "frozen"],
      correct: 0,
      explanation: "Soil is a mixture of dirt and organic (living) materials."
    },
    {
      question: "Air is a mixture of what?",
      options: ["Different gases", "Rocks and shells", "Dirt and water", "Only one gas"],
      correct: 0,
      explanation: "Even the air is a mixture of different gases."
    },
    {
      question: "Substances in a mixture go through what kind of change?",
      options: ["A physical change", "A chemical reaction", "No change at all", "A change into energy"],
      correct: 0,
      explanation: "In a mixture, the substances go through a physical change, but their structure stays the same."
    },
    {
      question: "Which mixture is EASY to separate?",
      options: ["Fruit salad", "Cake batter", "Baked bread", "Scrambled eggs"],
      correct: 0,
      explanation: "You can pick the individual pieces of fruit out of a fruit salad."
    },
    {
      question: "Why is cake batter a hard mixture to \"undo\"?",
      options: ["You can't easily separate the flour, butter, eggs, and sugar", "It has no ingredients", "It's made of only one element", "It's made of gravel"],
      correct: 0,
      explanation: "Once mixed, you can't easily separate the flour, butter, eggs, and sugar in cake batter."
    },
    {
      question: "How could you separate a trail mix of raisins and nuts?",
      options: ["Pick the raisins away from the nuts", "Bake it", "Freeze it into one block", "You can't separate trail mix"],
      correct: 0,
      explanation: "Trail mix is easy to separate: you can pick the raisins away from the nuts."
    },
    // --- Mixture Lab ---
    {
      question: "In the Mixture Lab, what was in cup G?",
      options: ["Gravel", "Gold", "Glue", "Grass"],
      correct: 0,
      explanation: "G = gravel, P = powder (diatomaceous earth), S = salt (sodium chloride)."
    },
    {
      question: "In the Mixture Lab, what was the powder in cup P?",
      options: ["Diatomaceous earth", "Baking soda", "Flour", "Sugar"],
      correct: 0,
      explanation: "The powder was diatomaceous earth."
    },
    {
      question: "What is the chemical name for the salt used in the Mixture Lab?",
      options: ["Sodium chloride", "Carbon dioxide", "Hydrogen", "Iron"],
      correct: 0,
      explanation: "The salt is sodium chloride."
    },
    {
      question: "What is the safety rule for observing the lab substances?",
      options: ["You may feel them, but DO NOT TASTE", "You may taste a tiny bit", "You may not look at them", "You must smell each one first"],
      correct: 0,
      explanation: "You may feel each substance, but as always, DO NOT TASTE in the science lab."
    },
    {
      question: "How much of each substance goes into its cup?",
      options: ["One scoop (5 mL)", "Three scoops (15 mL)", "A full cup", "One drop"],
      correct: 0,
      explanation: "Place one scoop (5 mL) of each substance into its cup."
    },
    {
      question: "In Part 2 of the Mixture Lab, how much water goes into each cup?",
      options: ["50 mL", "5 mL", "500 mL", "1 mL"],
      correct: 0,
      explanation: "Measure 50 mL of water for each cup."
    },
    {
      question: "Before adding water to the cups, what do you do first?",
      options: ["Predict what might happen", "Taste the water", "Separate the gravel", "Throw the cups away"],
      correct: 0,
      explanation: "The slide asks: what might happen if we add water to each cup? Predict first, then add the water and observe."
    },
    {
      question: "After adding water, what question do you answer in Part 2?",
      options: ["What do you notice about the particles now?", "How much does the cup cost?", "What color is the table?", "How many elements are there?"],
      correct: 0,
      explanation: "Part 2 is Observe and Record: what do you notice about the particles now?"
    },
    {
      question: "Which kind of salt was NOT one of the team choices for the Mixture Lab?",
      options: ["Sea glass", "Epsom salt", "Table salt", "Rock salt"],
      correct: 0,
      explanation: "Teams chose epsom, table, or rock salt."
    },
    {
      question: "What is Part 3 of the Mixture Lab about?",
      options: ["How we could separate the gravel, powder and salt", "Adding more salt", "Drawing the atom", "Measuring the temperature"],
      correct: 0,
      explanation: "Part 3 asks how we could separate these: the gravel from the water, the powder, and the salt."
    },
    // --- Matter or not matter ---
    {
      question: "Which of these is matter?",
      options: ["A snowflake", "Hatred", "Christmas spirit", "Energy"],
      correct: 0,
      explanation: "A snowflake has mass and takes up space, so it is matter. Feelings and energy are not matter."
    },
    {
      question: "Why is Christmas spirit NOT matter?",
      options: ["It has no mass and doesn't take up space", "It is too cold", "It is a mixture", "It is made of atoms"],
      correct: 0,
      explanation: "Matter has mass and volume and takes up space. A feeling like Christmas spirit doesn't."
    },
    {
      question: "You can't see air. Is it matter?",
      options: ["Yes, it is made of tiny particles and takes up space", "No, because you can't see it", "No, because it is energy", "Only when it is windy"],
      correct: 0,
      explanation: "Air is matter. It's made of tiny particles and takes up space (it's even a mixture of gases)."
    },
    {
      question: "Which of these is one of the observation categories for the Mixture Lab?",
      options: ["Particle size", "Taste", "Price", "Smell from far away"],
      correct: 0,
      explanation: "Observe color, texture, particle shape, particle size, and other."
    },
    {
      question: "\"The gravel feels rough and bumpy.\" Which observation category is this?",
      options: ["Texture", "Color", "Particle size", "Particle shape"],
      correct: 0,
      explanation: "How something feels is its texture."
    },
    {
      question: "How should you set up your notebook page for the Mixture Lab?",
      options: ["Divide it into 3 equal parts for 3 observations", "Draw a line graph", "Write only one word", "Leave it blank"],
      correct: 0,
      explanation: "Divide your page into 3 equal parts. You make 3 observations, one for each substance."
    }
  ],

  skills: [
    {
      key: "matter-energy-chemistry",
      label: "Matter, energy & what chemistry is",
      remember: "Everything in the known universe is matter or energy. Matter = the materials of the universe; it has mass and volume, is made of tiny particles and takes up space. Energy = the drive that makes things happen. Sort: carrot, water, dust, air, snowflake, reindeer, cookie = matter; hatred, Christmas spirit, energy = not matter. Chemistry = identifying the substances that make up matter, and studying how substances react and change when combined (chemical reactions).",
      workedExample: "Rock → has mass, takes up space → matter\nThe drive that makes things happen → energy\nSubstances combine and change → chemical reaction"
    },
    {
      key: "atoms-elements",
      label: "Atoms & elements",
      remember: "Atom = the smallest unit of matter. Nucleus in the center (protons + neutrons), electrons around it. All matter is made of 92 naturally occurring elements. Familiar: sulfur, silver, hydrogen, iron. Rare: erbium, gadolinium, rhenium. Elements combine in various ways to make every substance. An atom is the smallest piece of an element that still keeps its characteristics.",
      workedExample: "Iron → familiar element · Rhenium → rare element\nNucleus = protons + neutrons · electrons go around"
    },
    {
      key: "sorting-matter",
      label: "Pure substances vs. mixtures",
      remember: "All Matter → Pure Substances (element, compound) or Mixtures (homogeneous, heterogeneous). Element: one kind of particle. Compound: different particles joined. Homogeneous: evenly mixed. Heterogeneous: in clumps, not even. Mixture = different materials together, each keeping its own properties, no chemical reactions. Sand = rocks + shells; soil = dirt + organic materials; air = gases. Fruit salad and trail mix are easy to separate; cake batter is not.",
      workedExample: "Rocks + shells still rocks + shells → mixture (sand)\nPick raisins from nuts → easy to separate\nFlour + eggs + sugar in batter → hard to undo"
    },
    {
      key: "mixture-lab",
      label: "The Mixture Lab",
      remember: "3 substances: G = gravel, P = powder (diatomaceous earth), S = salt (sodium chloride). Team picks epsom, table or rock salt. Label 3 cups G, P, S and put one scoop (5 mL) of each in. Divide your notebook page into 3 equal parts for 3 observations. Feel, but DO NOT TASTE. Observe color, texture, particle shape, particle size, and other. Part 2: predict, add 50 mL of water to each cup, then notice what the particles do. Part 3 (next class): how could we separate the gravel, powder and salt?",
      workedExample: "For each cup (G, P, S) write: Color · Texture · Particle shape · Particle size · Other\n\"Feels rough\" → texture · \"Tiny grains\" → particle size\nPart 1: 5 mL scoop → Part 2: predict, then 50 mL water → Part 3: separate"
    }
  ]
};
