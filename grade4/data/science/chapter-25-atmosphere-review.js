/* ==========================================================
   Science Chapter 25 — Atmosphere Test Review
   Earth's Systems unit. Follows Chapter 24.
   Built from: the Atmosphere Study Guide (21 questions + the
   "practice reading a weather map" page) and Atmosphere day 18
   (12/4): Meteorology, the Create-a-Weather-Map handouts, and
   "Becoming a meteorologist" (Map 1, Map 2, Map 3 team task).
   The study guide has no answer key, so every answer here comes
   from what the class already taught in Chapters 17–24.
   Weather Maps due 12/8; Atmosphere Test 12/10.
   12/9 addition: the in-class study guide review ("Battle of the
   Brains: Atmosphere Edition" slides, which include the teacher's
   answers). Adds a "Battle of the Brains" section and 8 quiz
   questions on what each front brings, cumulonimbus storms and the
   convection current that makes wind.
   ========================================================== */

export const chapter = {
  id: "chapter-25-atmosphere-review",
  name: "Atmosphere Test Review",
  shortName: "Atmo Review",

  studyGuideHtml: `
    <h2>🌎 Atmosphere Test Review</h2>
    <p>The <strong>Atmosphere Study Guide</strong> is ready, and the <strong>Atmosphere Test is 12/10</strong>! This chapter walks through the study guide's big ideas: layers, warm air and convection, cloud word parts, air pressure, weather vs. climate, fronts, H and L, and wind. Then it practices reading and making weather maps like a <strong>meteorologist</strong>. (Weather Maps are due <strong>12/8</strong>.)</p>

    <div class="study-guide">
      <div class="sg-row">
        <span class="sg-label">Layers of the atmosphere 🪜</span>
        <div class="sg-def">
          • There are <strong>5 layers</strong>: troposphere, stratosphere, mesosphere, thermosphere, exosphere (from the ground up).<br>
          • <strong>All the weather</strong> happens in the <strong>troposphere</strong>, the <strong>lowest</strong> layer, where we live.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Warm air rises ⬆️ and convection ☀️</span>
        <div class="sg-def" style="background:#FFEBEE;">
          • When air gets <strong>warmer</strong>, it <strong>rises</strong>. <strong>Why?</strong> Warm air molecules move <strong>faster</strong> and spread <strong>apart</strong>, so the air <strong>expands</strong> and becomes <strong>less dense</strong>. Less-dense air floats up, like a hot air balloon.<br>
          • Cool air is <strong>more dense</strong>, so it <strong>sinks</strong>.<br>
          • The energy that makes <strong>convection</strong> in our atmosphere comes from the <strong>Sun</strong>. The Sun warms the ground → the air near the ground warms and rises → up high it cools and sinks → and the loop repeats.<br>
          • At a front, warm air rises over or is pushed up by the cold air for the same reason: <strong>warm air is less dense</strong> than cold air.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Cloud word parts 🔤</span>
        <div class="sg-def" style="background:#FFF9C4;">
          • <strong>Cumulus</strong> = "<strong>heap</strong>" → puffy clouds that can grow up (vertically)<br>
          • <strong>Nimbus</strong> = "<strong>dark cloud</strong>" → clouds that make <strong>precipitation</strong><br>
          • <strong>Cirrus</strong> = "<strong>curl of hair</strong>" → clouds made of <strong>ice crystals</strong>, high in the troposphere<br>
          • <strong>Stratus</strong> = "<strong>layer</strong>" → clouds that cover the sky in <strong>layered sheets</strong>
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Meteorologists &amp; what causes weather 🧑‍🔬</span>
        <div class="sg-def">
          • <strong>Meteorologists</strong> are scientists who study the <strong>weather</strong>. (<strong>Meteorology</strong> is the study of the atmosphere, focusing on weather and climate.)<br>
          • <strong>What causes weather?</strong> Differences in <strong>temperature</strong>, <strong>wind patterns</strong> and <strong>moisture levels</strong> in the air.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Air pressure 👇</span>
        <div class="sg-def" style="background:#E3F2FD; border-left-color: var(--primary-blue);">
          • <strong>Air (atmospheric) pressure</strong> is the <strong>force caused by the mass of the air above you</strong> pushing down.<br>
          • Air pressure is <strong>higher at sea level</strong> than on a mountaintop. At sea level there's the <strong>most air above you</strong>, and the air is <strong>densest</strong>. On a mountaintop there's <strong>less air above you</strong>, so there's <strong>less pressure</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Weather vs. climate 🌤️🗺️</span>
        <div class="sg-def" style="background:#E8F5E9;">
          • <strong>Weather</strong> = the <strong>daily</strong> condition of the air outdoors (temperature, clouds, wind, rain). It's <strong>constantly changing</strong>.<br>
          • <strong>Climate</strong> = the <strong>average</strong> weather of a region <strong>year after year</strong> (about <strong>30 years</strong>), looking at temperature and precipitation.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Fronts and their symbols 🔵🔴</span>
        <div class="sg-def">
          The <strong>boundary between two air masses</strong> is called a <strong>front</strong>.<br>
          • <strong>Cold front:</strong> <strong>blue</strong> line with <strong>triangles</strong>. Cold air pushes under warm air and shoves it up fast → short, heavy storms.<br>
          • <strong>Warm front:</strong> <strong>red</strong> line with <strong>half circles (bumps)</strong>. Warm air slides up over cold air slowly → light rain for a long time.<br>
          • <strong>Stationary front:</strong> <strong>red bumps on one side, blue triangles on the other</strong>. The air masses <strong>stop moving</strong> because <strong>neither one is powerful enough</strong> to push the other out of the way.<br>
          • <strong>Occluded front:</strong> <strong>purple</strong> line with triangles and bumps on the <strong>same side</strong>. A cold front catches up and traps a warm front.<br>
          <strong>Which way is it moving?</strong> For warm and cold fronts, the front moves toward the side the <strong>triangles or bumps point</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">H, L and wind 💨</span>
        <div class="sg-def" style="background:#FFF9C4;">
          • <strong>H = high pressure:</strong> sinking, cool, dry air → usually <strong>clear and sunny</strong>.<br>
          • <strong>L = low pressure:</strong> rising, warm, moist air → if there's enough moisture, <strong>rain or thunderstorms</strong> are often nearby.<br>
          • <strong>What causes wind?</strong> The Sun heats Earth <strong>unevenly</strong>, so some air is warm (less dense) and some is cool (denser). Air moves <strong>from high pressure to low pressure</strong> (from denser air to less-dense air). <strong>That moving air is wind.</strong>
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Reading a weather map 🧭</span>
        <div class="sg-def" style="background:#E3F2FD;">
          <strong>Know your directions!</strong> On a U.S. map, <strong>North</strong> is up, <strong>South</strong> is down, <strong>East</strong> is right (Atlantic side) and <strong>West</strong> is left (Pacific side). The <strong>compass rose</strong> shows N, S, E and W.<br>
          <strong>Study guide map:</strong> an <strong>L</strong> sits near the Great Lakes, with a <strong>cold front</strong> (blue triangles) stretching south from it to the Gulf of Mexico. The triangles point <strong>east</strong>, toward Charlotte and New York, so those cities are in the front's path. <strong>Atlanta</strong>, right at the front, has <strong>light rain</strong>. Behind the front there's an area of <strong>light snow</strong>. Two <strong>H</strong>'s sit out west, and <strong>Miami</strong> is far from the front.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Becoming a meteorologist 🎤</span>
        <div class="sg-def" style="background:#E8F5E9;">
          <strong>Einstein Wonders:</strong> do you have what it takes to become a meteorologist? In teams, you pick <strong>Map 1, 2 or 3</strong>, sketch it, draw a final copy with <strong>colors and a key</strong>, and write a <strong>script</strong> that tells the weather <strong>right now</strong> and gives a <strong>prediction</strong> for what's coming soon. Team jobs: mapmaker/compass, symbols/key, script writer, speaker.<br>
          <strong>Examples of drawing a map task:</strong><br>
          • "Cold front moving <strong>southeast</strong> across the Appalachian Mountains" → blue line, triangles pointing <strong>southeast</strong>.<br>
          • "Warm front moving <strong>north</strong> across the plains" → red line, bumps pointing <strong>north</strong>.<br>
          • "Stationary front oriented <strong>east-west</strong>" → a line running left to right, red bumps on one side, blue triangles on the other.<br>
          • "Add rain around the <strong>correct</strong> pressure system" → put the rain around the <strong>L</strong>, not the H.<br>
          • "Warm front moving from Nebraska to Oklahoma" → bumps point <strong>south</strong>. "Cold front moving from the Atlantic Ocean to New Jersey" → triangles point <strong>west</strong>, toward land.<br>
          • Temperature bands get a color in the key (yellow = 80s, purple = 30s on the class maps).
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Battle of the Brains (12/9 review) 🧠</span>
        <div class="sg-def" style="background:#F3E5F5;">
          The class went over the study guide the day before the test. The teacher's answers added these details:<br>
          • <strong>Cold front:</strong> the weather is likely <strong>raining</strong>, perhaps a <strong>storm</strong>. <strong>Behind</strong> a cold front come <strong>colder temperatures</strong>.<br>
          • <strong>Warm front:</strong> may bring <strong>light showers</strong> and then <strong>warmer temperatures</strong>.<br>
          • <strong>Stationary front:</strong> the two air masses are <strong>battling and not moving</strong>. There is probably some <strong>precipitation along the front line</strong>.<br>
          • <strong>Cumulonimbus</strong> clouds cause <strong>storms</strong>, like the ones we see during <strong>monsoon season in Arizona</strong>. (<strong>Nimbus</strong> means dark clouds.)<br>
          • <strong>High pressure (H):</strong> cold, dense air → usually <strong>clear skies and nice sunny weather</strong>. <strong>Low pressure (L):</strong> warm, wet air → usually <strong>cloudy skies, rain</strong>, and <strong>snow</strong> if it's cold enough. In the class diagram, <strong>rising air</strong> was marked <strong>L, WET</strong> and <strong>sinking air</strong> was marked <strong>H, DRY</strong>.<br>
          • <strong>What causes wind?</strong> Warm air rises, and then the colder, denser air <strong>swoops in</strong>. That's a <strong>convection current</strong>!
        </div>
      </div>
    </div>

    <div class="highlight">
      <strong>Common mistake:</strong> Thinking air pressure is higher on a mountaintop because it's "closer to the sky". It's the opposite! Pressure comes from the <strong>air above you</strong>. At <strong>sea level</strong> the most air is stacked above you, so pressure is <strong>highest</strong> there. Another one: rain goes around the <strong>L</strong> (low pressure, rising moist air), not the H.
    </div>

    <div class="fun-fact">
      <span>💡</span>
      <div><strong>Einstein Wonders:</strong> Do you have what it takes to become a meteorologist? A meteorologist reads the H's, L's and fronts on a map, says what the weather is <strong>right now</strong>, and then <strong>predicts</strong> what's coming next by looking at which way the fronts are moving. After this unit, you can do that too!</div>
    </div>
  `,

  miniCheck: [
    {
      question: "In which layer of the atmosphere does all the weather happen?",
      options: ["Troposphere", "Stratosphere", "Mesosphere", "Exosphere"],
      correct: 0,
      explanation: "All of Earth's weather happens in the troposphere, the lowest layer, where we live."
    },
    {
      question: "Is air pressure higher on a mountaintop or at sea level?",
      options: ["At sea level", "On a mountaintop", "It's exactly the same", "There is no air pressure at sea level"],
      correct: 0,
      explanation: "At sea level there is the most air above you, so the pressure is highest. On a mountaintop there's less air above you and less pressure."
    },
    {
      question: "Which cloud word part means \"curl of hair\" and names high clouds made of ice crystals?",
      options: ["Cirrus", "Cumulus", "Stratus", "Nimbus"],
      correct: 0,
      explanation: "Cirrus means \"curl of hair.\" Cirrus clouds are made of ice crystals high in the troposphere."
    },
    {
      question: "What type of front forms when the air masses stop moving because neither one can push the other out of the way?",
      options: ["Stationary front", "Cold front", "Warm front", "Occluded front"],
      correct: 0,
      explanation: "\"Stationary\" means staying still. Neither air mass is powerful enough to move the other."
    },
    {
      question: "If there is enough moisture in the air, which pressure system often has rain or thunderstorms nearby?",
      options: ["Low pressure (L)", "High pressure (H)", "Both have the same weather", "Neither ever has rain"],
      correct: 0,
      explanation: "At low pressure, warm, moist air rises, cools and condenses into clouds, so rain or thunderstorms are often nearby."
    }
  ],

  chapterQuiz: [
    // --- Layers ---
    {
      question: "How many layers does the atmosphere have?",
      options: ["5", "3", "4", "7"],
      correct: 0,
      explanation: "There are 5 layers: troposphere, stratosphere, mesosphere, thermosphere and exosphere."
    },
    {
      question: "Which part of the atmosphere is where all the weather occurs?",
      options: ["The troposphere, the lowest layer", "The stratosphere, with the ozone layer", "The thermosphere, the hottest layer", "The exosphere, the last layer"],
      correct: 0,
      explanation: "Weather takes place in the troposphere, the lowest layer, where we live."
    },

    // --- Warm air, convection ---
    {
      question: "When air gets warmer, what happens to it?",
      options: ["It rises", "It sinks", "It turns into a liquid", "It stops moving"],
      correct: 0,
      explanation: "Warm air rises, like the air in a hot air balloon."
    },
    {
      question: "WHY does warm air rise?",
      options: [
        "Its molecules move faster and spread apart, so it is less dense",
        "Its molecules squeeze closer together, so it is more dense",
        "Warm air has more molecules in the same space",
        "The Moon pulls it up"
      ],
      correct: 0,
      explanation: "Warm air molecules move faster and spread apart. The air expands and becomes less dense, so it rises."
    },
    {
      question: "Where does the energy that makes convection in our atmosphere come from?",
      options: ["The Sun", "The Moon", "The center of the Earth", "The ocean tides"],
      correct: 0,
      explanation: "Energy from the Sun warms the ground, the air near the ground warms and rises, then cools and sinks. That loop is convection."
    },
    {
      question: "Put the convection loop in order, starting with the Sun.",
      options: [
        "Sun warms the ground → air near the ground warms and rises → air cools up high and sinks",
        "Air cools and sinks → Sun warms the ground → air freezes",
        "Air rises → Sun goes down → ground warms",
        "Sun warms the ocean floor → air sinks → air stops"
      ],
      correct: 0,
      explanation: "Energy from the Sun warms the ground, the air near the ground warms and rises, and up high it cools and sinks. Then it repeats."
    },
    {
      question: "When warm air pushes into cold air, why does the warm air rise?",
      options: [
        "Warm air is less dense than the cold air",
        "Warm air is more dense than the cold air",
        "Cold air always floats on top",
        "Warm air has no mass at all"
      ],
      correct: 0,
      explanation: "Warm air is less dense than cold air, so the warm air goes up over the cold, denser air."
    },
    {
      question: "Cool air is _____ dense than warm air, so it _____.",
      options: ["more; sinks", "less; rises", "more; rises", "less; sinks"],
      correct: 0,
      explanation: "Cool air molecules are packed closer together, so cool air is more dense and sinks."
    },

    // --- Cloud word parts ---
    {
      question: "Which word part means \"heap\" and names puffy clouds that can grow vertically?",
      options: ["Cumulus", "Cirrus", "Stratus", "Nimbus"],
      correct: 0,
      explanation: "Cumulus means \"heap.\" Cumulus clouds are puffy and can grow up."
    },
    {
      question: "Which word part means \"dark cloud\" and names clouds that produce precipitation?",
      options: ["Nimbus", "Cumulus", "Cirrus", "Stratus"],
      correct: 0,
      explanation: "Nimbus (or nimbo-) means \"dark cloud.\" Nimbus clouds bring precipitation."
    },
    {
      question: "Which word part means \"layer\" and names clouds that cover the sky in layered sheets?",
      options: ["Stratus", "Cumulus", "Cirrus", "Alto"],
      correct: 0,
      explanation: "Stratus means \"layer.\" Stratus clouds spread across the sky in layered sheets."
    },
    {
      question: "Cirrus clouds are made of _____ and are found _____ in the troposphere.",
      options: ["ice crystals; high", "raindrops; at the ground", "dust; in the middle", "smoke; near the ocean"],
      correct: 0,
      explanation: "Cirrus (\"curl of hair\") clouds are made of ice crystals high in the troposphere."
    },
    {
      question: "A tall, puffy, dark storm cloud is called a cumulonimbus. Which two word parts build its name?",
      options: ["\"Heap\" + \"dark cloud\"", "\"Layer\" + \"curl of hair\"", "\"Curl of hair\" + \"heap\"", "\"Layer\" + \"dark cloud\""],
      correct: 0,
      explanation: "Cumulo- means \"heap\" (puffy) and -nimbus means \"dark cloud\" (precipitation)."
    },

    // --- Meteorologists, weather, air pressure ---
    {
      question: "What do meteorologists study?",
      options: ["The weather", "Rocks and minerals", "Stars and planets", "Ocean animals"],
      correct: 0,
      explanation: "Meteorologists are scientists who study the weather."
    },
    {
      question: "What causes weather?",
      options: [
        "Differences in temperature, wind patterns and moisture levels in the air",
        "The phases of the Moon",
        "Earthquakes under the ground",
        "Only the time of day"
      ],
      correct: 0,
      explanation: "Differences in temperature, wind patterns and moisture levels in the air cause weather."
    },
    {
      question: "What does air pressure mean?",
      options: [
        "The force caused by the mass of the air above you pushing down",
        "How fast the wind is blowing",
        "How much rain falls in a day",
        "How hot the air is"
      ],
      correct: 0,
      explanation: "Air (atmospheric) pressure is the force caused by the mass of the air above you."
    },
    {
      question: "Why is air pressure lower on top of a tall mountain?",
      options: [
        "There is less air above you pushing down",
        "There is more air above you pushing down",
        "Mountains have no air",
        "The Sun is closer and pushes the air away"
      ],
      correct: 0,
      explanation: "On a mountaintop, part of the atmosphere is below you, so less air is above you. Less air above = less pressure."
    },

    // --- Weather vs. climate ---
    {
      question: "Which is the best definition of weather?",
      options: [
        "The daily condition of the air outdoors, and it's constantly changing",
        "The average weather of a place over about 30 years",
        "The layer of air closest to space",
        "The boundary between two air masses"
      ],
      correct: 0,
      explanation: "Weather is the daily condition of the air, like temperature, wind and rain. It's always changing."
    },
    {
      question: "Which is the best definition of climate?",
      options: [
        "The average weather of a region year after year (about 30 years)",
        "What the sky looks like right now",
        "Tomorrow's forecast",
        "How fast the wind blew this morning"
      ],
      correct: 0,
      explanation: "Climate is the average or typical weather of a region year after year, about 30 years."
    },
    {
      question: "\"There might be a thunderstorm this afternoon.\" Is this weather or climate?",
      options: ["Weather", "Climate", "Neither", "Both at once"],
      correct: 0,
      explanation: "One afternoon's conditions are weather. Climate is the long-term average."
    },
    {
      question: "\"Summers in our desert are hot and dry year after year.\" Is this weather or climate?",
      options: ["Climate", "Weather", "Neither", "A front"],
      correct: 0,
      explanation: "A pattern that happens year after year describes climate."
    },

    // --- Fronts ---
    {
      question: "What is the boundary between two air masses called?",
      options: ["A front", "A jet stream", "A cloud", "An air pressure"],
      correct: 0,
      explanation: "A front is the boundary between air masses. Weather changes happen at fronts."
    },
    {
      question: "Which symbol shows a cold front?",
      options: ["A blue line with triangles", "A red line with half circles", "A purple line with triangles and bumps on one side", "A line with red bumps on one side and blue triangles on the other"],
      correct: 0,
      explanation: "Cold front = blue line with triangles."
    },
    {
      question: "Which symbol shows a warm front?",
      options: ["A red line with half circles (bumps)", "A blue line with triangles", "A big letter H", "A purple line with triangles and bumps on one side"],
      correct: 0,
      explanation: "Warm front = red line with half circles."
    },
    {
      question: "Which symbol shows an occluded front?",
      options: ["A purple line with triangles and bumps on the same side", "A blue line with triangles", "A red line with bumps", "Red bumps on one side and blue triangles on the other"],
      correct: 0,
      explanation: "An occluded front is purple with triangles and bumps on the same side. A cold front has caught up and trapped a warm front."
    },
    {
      question: "For warm and cold fronts, how can you tell which direction the front is moving?",
      options: [
        "It moves toward the side the triangles or bumps point",
        "It always moves north",
        "It moves away from the triangles or bumps",
        "You can only tell by the color"
      ],
      correct: 0,
      explanation: "The triangles (cold) or bumps (warm) point in the direction the front is moving."
    },
    {
      question: "A blue line has triangles all pointing south. What type of front is it, and which way is it moving?",
      options: ["Cold front, moving south", "Warm front, moving south", "Cold front, moving north", "Stationary front, not moving"],
      correct: 0,
      explanation: "Blue with triangles = cold front, and the triangles point the way it moves: south."
    },
    {
      question: "A red line has bumps pointing north. What type of front is it, and which way is it moving?",
      options: ["Warm front, moving north", "Cold front, moving north", "Warm front, moving south", "Occluded front, moving east"],
      correct: 0,
      explanation: "Red with bumps = warm front, and the bumps point the way it moves: north."
    },

    // --- H, L and wind ---
    {
      question: "What causes wind?",
      options: [
        "Air moving from high pressure to low pressure",
        "Air moving from low pressure to high pressure",
        "Clouds rubbing against each other",
        "Trees waving their branches"
      ],
      correct: 0,
      explanation: "Uneven heating makes areas of high and low pressure. Air moves from high to low pressure, and that moving air is wind."
    },
    {
      question: "Wind starts because the Sun heats Earth _____.",
      options: ["unevenly, so some air is warm and some is cool", "exactly the same everywhere", "only at night", "only over the ocean"],
      correct: 0,
      explanation: "Uneven heating makes warm, less-dense air and cool, denser air. The denser air moves toward the less-dense air: wind."
    },
    {
      question: "A big H is over your city. What weather do you expect?",
      options: ["Clear, sunny, dry weather", "Rain and thunderstorms", "A tornado", "Heavy snow"],
      correct: 0,
      explanation: "High pressure has sinking, dry air and usually means clear, sunny weather."
    },
    {
      question: "On Map 2, you must \"add rain around the correct pressure system.\" Where does the rain go?",
      options: ["Around the L (low pressure)", "Around the H (high pressure)", "Only on the stationary front", "Nowhere; maps never show rain"],
      correct: 0,
      explanation: "Low pressure has rising, moist air that cools and condenses, so the rain goes around the L."
    },

    // --- Directions and reading a map ---
    {
      question: "On a map of the United States, which direction is the Atlantic Ocean side?",
      options: ["East", "West", "North", "South"],
      correct: 0,
      explanation: "North is up, south is down, east is right (Atlantic) and west is left (Pacific)."
    },
    {
      question: "On the study guide map, a cold front runs from an L near the Great Lakes down to the Gulf of Mexico, with the triangles pointing east toward Charlotte and New York. Which way is the front moving?",
      options: ["East", "West", "North", "It isn't moving"],
      correct: 0,
      explanation: "The triangles point east, so the cold front is moving east."
    },
    {
      question: "On that same map, Atlanta is right at the cold front and has light rain. Charlotte is just east of the front. What weather will Charlotte probably get next?",
      options: ["Rain as the front arrives", "Nothing will change", "A hurricane", "The same weather as Miami forever"],
      correct: 0,
      explanation: "The front is moving east toward Charlotte, so Charlotte is in its path and will get the rain next."
    },
    {
      question: "On the study guide map, which city is farthest from the cold front and least likely to get its rain soon?",
      options: ["Miami", "Atlanta", "Charlotte", "New York"],
      correct: 0,
      explanation: "Miami is far to the south and east of the front's line, so it isn't getting the front's weather now."
    },

    // --- Becoming a meteorologist / create a weather map ---
    {
      question: "Map 1 says: \"Draw a cold front moving to the southeast across the Appalachian Mountains.\" How do you draw it?",
      options: [
        "A blue line with triangles pointing southeast",
        "A red line with bumps pointing southeast",
        "A blue line with triangles pointing northwest",
        "A big L over the mountains"
      ],
      correct: 0,
      explanation: "Cold front = blue triangles, and they point the way it's moving: southeast."
    },
    {
      question: "One weather map says: \"Draw a warm front moving from Nebraska to Oklahoma.\" Oklahoma is south of Nebraska. Which way do the bumps point?",
      options: ["South", "North", "East", "West"],
      correct: 0,
      explanation: "The front moves from Nebraska toward Oklahoma, which is south, so the bumps point south."
    },
    {
      question: "One weather map says: \"Draw a cold front moving from the Atlantic Ocean to New Jersey and Delaware.\" Which way do the triangles point?",
      options: ["West, toward the land", "East, out to sea", "North, toward Canada", "Up, toward space"],
      correct: 0,
      explanation: "The Atlantic is east of New Jersey, so a front moving from the ocean onto land is moving west. The triangles point west."
    },
    {
      question: "Map 2 says: \"Draw a stationary front that is oriented east-west.\" How should the line look?",
      options: [
        "A line running left to right, with red bumps on one side and blue triangles on the other",
        "A line running up and down, with only blue triangles",
        "A purple line with triangles and bumps on the same side",
        "A big letter S in the middle of the map"
      ],
      correct: 0,
      explanation: "East-west means left to right on the map. A stationary front has red bumps on one side and blue triangles on the other."
    },
    {
      question: "In the \"Becoming a meteorologist\" project, what should your team's script tell the audience?",
      options: [
        "The weather right now and a prediction for what's coming soon",
        "Only the names of all 50 states",
        "The history of weather maps",
        "The date of the Atmosphere test"
      ],
      correct: 0,
      explanation: "The script tells the weather right now and predicts what is coming soon, just like a TV meteorologist."
    },
    {
      question: "What does the compass rose on a weather map show?",
      options: ["North, South, East and West", "Where it is raining", "The temperature", "The high and low pressure systems"],
      correct: 0,
      explanation: "The compass rose shows the directions N, S, E and W, so you can tell which way the fronts are moving."
    },
    {
      question: "What kind of temperatures come BEHIND a cold front?",
      options: ["Colder temperatures", "Warmer temperatures", "The same temperatures", "Hot, dry desert heat"],
      correct: 0,
      explanation: "A cold front is cold air pushing in. Once it passes, the cold air mass is behind it, so temperatures get colder."
    },
    {
      question: "What weather does a cold front likely bring as it passes?",
      options: ["Rain, perhaps a storm", "Clear, sunny skies", "Light showers and then warmer temperatures", "No change at all"],
      correct: 0,
      explanation: "In the class review, the answer for a cold front was: the weather is likely raining, perhaps a storm."
    },
    {
      question: "What weather may a warm front bring?",
      options: ["Light showers and then warmer temperatures", "Heavy storms and then colder temperatures", "Snow for a whole week", "Clear skies with no clouds"],
      correct: 0,
      explanation: "A warm front may bring light showers and then warmer temperatures."
    },
    {
      question: "At a stationary front, what is probably happening?",
      options: [
        "The two air masses are battling and not moving, with some precipitation along the front line",
        "A cold front has caught up to a warm front and trapped it",
        "Warm air is quickly pushing cold air away",
        "The sky is always clear and sunny"
      ],
      correct: 0,
      explanation: "Stationary means not moving. Neither air mass can push the other, so they \"battle\" in place, and there's probably some precipitation along the front."
    },
    {
      question: "Which cloud causes storms like the ones during monsoon season in Arizona?",
      options: ["Cumulonimbus", "Cirrus", "Stratus", "Cumulus"],
      correct: 0,
      explanation: "Cumulonimbus clouds are storm clouds. Nimbus means dark clouds."
    },
    {
      question: "Complete the class answer: \"Warm air rises and then the colder, denser air ______.\"",
      options: ["swoops in. That's a convection current!", "disappears into space", "turns into a cloud right away", "stops all the wind"],
      correct: 0,
      explanation: "Wind happens because warm air rises and colder, denser air swoops in to take its place. That moving loop of air is a convection current."
    },
    {
      question: "Low pressure usually means cloudy skies, rain, and ______ if temperatures are cold enough.",
      options: ["snow", "sunshine", "a heat wave", "clear skies"],
      correct: 0,
      explanation: "Low pressure (L) has warm, wet air. It usually means cloudy skies and rain, and snow if it's cold enough."
    },
    {
      question: "In the class diagram, rising air was labeled with one pressure letter and sinking air with another. Which is right?",
      options: [
        "Rising air: L and WET. Sinking air: H and DRY.",
        "Rising air: H and DRY. Sinking air: L and WET.",
        "Rising air: H and WET. Sinking air: L and DRY.",
        "Both were labeled H"
      ],
      correct: 0,
      explanation: "Warm, wet air rises at low pressure (L), where clouds and rain form. Cold, dense air sinks at high pressure (H), where it's dry and sunny."
    }
  ],

  skills: [
    {
      key: "atmo-review-layers-convection",
      label: "Layers, warm air & convection",
      remember: "The atmosphere has 5 layers; all weather happens in the troposphere (the lowest). Warm air rises because its molecules move faster and spread apart, so it's less dense. Cool air is denser and sinks. The energy for convection comes from the Sun: the Sun warms the ground, the air warms and rises, cools up high and sinks.",
      workedExample: "Hot air balloon goes up → warm air is less dense\nSun warms the ground → air rises → cools → sinks → repeat"
    },
    {
      key: "atmo-review-cloud-morphemes",
      label: "Cloud word parts",
      remember: "Cumulus = \"heap\" (puffy, grows up). Nimbus = \"dark cloud\" (precipitation). Cirrus = \"curl of hair\" (ice crystals, high in the troposphere). Stratus = \"layer\" (layered sheets across the sky).",
      workedExample: "Cumulo + nimbus = heaped-up rain cloud\nNimbo + stratus = dark, layered rain cloud"
    },
    {
      key: "atmo-review-pressure-weather-climate",
      label: "Air pressure, weather & climate",
      remember: "Meteorologists study weather. Weather is caused by differences in temperature, wind patterns and moisture. Air pressure = the force of the mass of air above you; it's higher at sea level than on a mountaintop. Weather = daily, changing conditions. Climate = average weather of a region over about 30 years.",
      workedExample: "Sea level vs. mountaintop → sea level has higher pressure\n\"Storm this afternoon\" → weather\n\"Hot, dry summers every year\" → climate"
    },
    {
      key: "atmo-review-fronts-wind-maps",
      label: "Fronts, H & L, wind and map directions",
      remember: "A front is the boundary between two air masses. Cold = blue triangles, warm = red bumps, stationary = bumps one side, triangles the other (neither air mass can push the other), occluded = purple, both on the same side. The triangles or bumps point the way the front moves. Wind = air moving from high to low pressure. Rain and thunderstorms are often near the L. On a U.S. map: N up, S down, E right (Atlantic), W left (Pacific).",
      workedExample: "Blue triangles pointing east → cold front moving east → cities to the east get rain next\nWarm front Nebraska → Oklahoma → bumps point south\nRain goes around the L"
    },
    {
      key: "atmo-review-front-weather",
      label: "What each front brings",
      remember: "Cold front: likely rain, perhaps a storm; colder temperatures behind it. Warm front: light showers, then warmer temperatures. Stationary front: the air masses battle and don't move; probably some precipitation along the front line. Cumulonimbus = storm clouds (like Arizona monsoon storms). Wind: warm air rises and colder, denser air swoops in, which is a convection current.",
      workedExample: "Cold front just passed → colder temperatures\nWarm front coming → light showers, then warmer\nWarm air rises + cold air swoops in → wind (convection current)"
    }
  ]
};
