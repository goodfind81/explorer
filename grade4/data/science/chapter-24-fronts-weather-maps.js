/* ==========================================================
   Science Chapter 24 — Fronts & Reading Weather Maps
   Earth's Systems unit, Atmosphere days 15–16 (12/1 and 12/2).
   Built from: the day-15 slides (Einstein Wonders "How do you
   read a weather map?", the four front symbols, the Fronts
   four-square notes: cold, warm, stationary and occluded fronts,
   and "What Causes Weather?" jet streams), and the day-16 slides
   (Fronts: air masses, fronts and why they're named after WWI
   armies; the six weather-map city questions; the RACE strategy;
   and the "Reading Weather Maps" article: cold vs. warm fronts,
   front symbols and colors, stationary fronts, H and L, wind,
   the Monday weather maps and the hurricane symbol, and how
   meteorologists forecast).
   Day 17 (12/3): H usually means clear, sunny weather and L usually
   means clouds, rain or snow; the rising-air (L, wet) / sinking-air
   (H, dry) diagram; and the Create-a-Weather-Map assignment.
   Chapter 22 already covers the basic air mass / front
   definitions and the triangle / half-circle symbols; this
   chapter goes deeper. Weather Maps HW due 12/8; Atmosphere
   test 12/10.
   ========================================================== */

export const chapter = {
  id: "chapter-24-fronts-weather-maps",
  name: "Fronts & Reading Weather Maps",
  shortName: "Fronts & Maps",

  studyGuideHtml: `
    <h2>🗺️ Fronts &amp; Reading Weather Maps</h2>
    <p><strong>Einstein Wonders:</strong> how do you <strong>read a weather map</strong>? You'll learn the <strong>four kinds of fronts</strong> and their symbols, what weather each one brings, what <strong>H</strong> and <strong>L</strong> mean, what causes <strong>wind</strong>, and how <strong>jet streams</strong> move weather from <strong>west to east</strong>. (Weather Maps homework is due 12/8, and the Atmosphere test is 12/10.)</p>

    <div class="study-guide">
      <div class="sg-row">
        <span class="sg-label">Air masses &amp; fronts 🌬️</span>
        <div class="sg-def">
          • <strong>Air mass:</strong> a body of air with similar <strong>moisture, pressure and temperature</strong>.<br>
          • <strong>Front:</strong> the <strong>boundary</strong> between air masses. <strong>Weather changes happen at fronts.</strong><br>
          • The <strong>movement of air masses</strong> helps predict the weather.<br>
          • The Sun heats Earth's surface <strong>more near the equator</strong> than at the poles. Air over the <strong>Caribbean Sea</strong> becomes <strong>warm</strong>; air over <strong>Alaska and northern Canada</strong> becomes <strong>cold</strong>. Cold air masses move <strong>south</strong>, warm air masses move <strong>north</strong>, and where they meet is a front.<br>
          • Why "fronts"? They move the way <strong>warring armies</strong> moved during <strong>World War I</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Cold front 🔵▲</span>
        <div class="sg-def" style="background:#E3F2FD;">
          <strong>Symbol:</strong> a <strong>blue</strong> line with <strong>triangles</strong> (points). The points show the <strong>direction the cold front is moving</strong>.<br>
          <strong>What happens:</strong> <strong>fast-moving cold air</strong> pushes into a warm air mass. The cold air <strong>pushes under</strong> the warm, moist air and shoves it up <strong>very rapidly</strong>. The warm air cools, water condenses, and a <strong>thunderstorm</strong> occurs.<br>
          <strong>Weather:</strong> <strong>cumulus or cumulonimbus</strong> clouds and <strong>thunderstorms</strong>: <strong>heavy rain and lightning for a short time</strong>. If the temperature difference between the air masses is large, a <strong>tornado</strong> might develop.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Warm front 🔴◗</span>
        <div class="sg-def" style="background:#FFEBEE;">
          <strong>Symbol:</strong> a <strong>red</strong> line with <strong>round bumps</strong> (half circles). The side with the bumps is the <strong>direction the warm front is moving</strong>.<br>
          <strong>What happens:</strong> a warm air mass overtakes a cold air mass. The warm air <strong>slides over the top</strong> of the cold air in a <strong>long, slanting wedge</strong>. It rises and cools <strong>slowly</strong>, and water vapor condenses over a <strong>long time</strong>.<br>
          <strong>Weather:</strong> <strong>drizzly, light rain for a long time</strong> or scattered clouds. You will often see <strong>high clouds</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Stationary front 🔴🔵</span>
        <div class="sg-def">
          <strong>Symbol:</strong> a line with <strong>red bumps on one side</strong> and <strong>blue points on the other</strong>.<br>
          <strong>What happens:</strong> a cold front and a warm front <strong>stop moving</strong>. They have run into each other, and <strong>neither is powerful enough to move the other</strong>. ("Stationary" means staying still.)<br>
          <strong>Weather:</strong> often <strong>clouds and precipitation</strong> at the front.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Occluded front 🟣</span>
        <div class="sg-def" style="background:#F3E5F5;">
          <strong>Symbol:</strong> a <strong>purple</strong> line with <strong>triangles and bumps on the same side</strong>.<br>
          <strong>What happens:</strong> a <strong>cold front catches up</strong> to another front, <strong>trapping a warm front</strong>. It makes a wedge of trapped air.<br>
          <strong>Weather:</strong> <strong>precipitation</strong> happens.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">H, L and wind 💨</span>
        <div class="sg-def" style="background:#FFF9C4;">
          On a weather map, a large <strong>H</strong> = <strong>high pressure</strong> and a large <strong>L</strong> = <strong>low pressure</strong>.<br>
          • <strong>High pressure:</strong> usually <strong>cool and dry</strong>, because high pressure goes with <strong>denser air</strong>, and denser air tends to be cool and dry.<br>
          • <strong>Low pressure:</strong> usually <strong>warmer and moist</strong>, because low pressure goes with <strong>less-dense air</strong>. It's <strong>windy and possibly rainy</strong>: warm air rises, cools and condenses into clouds, and it could start to rain.<br>
          • <strong>Wind:</strong> air moves <strong>from high pressure to low pressure</strong>. That movement of air <strong>is wind</strong>. Meteorologists look at the H's and L's to figure out <strong>which way</strong> and <strong>how hard</strong> the wind will blow.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Jet streams &amp; west to east ➡️</span>
        <div class="sg-def">
          <strong>Jet streams</strong> are <strong>narrow bands of strong wind</strong> that blow <strong>west to east</strong>, <strong>high in the troposphere</strong>. They impact <strong>weather</strong>, <strong>air travel</strong> and many other things in our atmosphere. On the class map, the air on one side of the jet stream was <strong>colder</strong> and the other side was <strong>warmer</strong>.<br>
          Winds in the upper atmosphere blow <strong>west to east</strong> over most of the United States, so most big weather systems also <strong>move from west to east</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">How meteorologists forecast 🧑‍🔬</span>
        <div class="sg-def" style="background:#E8F5E9;">
          At <strong>National Weather Service</strong> forecast offices, meteorologists use their skill and experience. They consider the weather variables <strong>air pressure, temperature, moisture and wind</strong>, plus what they know about general weather patterns.<br>
          <strong>Map examples from the article:</strong><br>
          • A cold front meets a warm front, so warm, moist air rises and condenses → forecast: <strong>rain</strong>.<br>
          • Air flows from a high over the Rocky Mountains toward a low over the Dakotas → forecast: <strong>wind</strong>.<br>
          • Cool, moist ocean air flows toward a low in southern California, warms, rises and could condense → forecast: <strong>clouds and possible showers</strong>.<br>
          • A red swirl symbol = a <strong>tropical storm or hurricane</strong> (Hurricane Rita in the article) → forecast: <strong>extreme wind and rain</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Reading a weather map 🏙️</span>
        <div class="sg-def">
          • A city <strong>right on a front</strong> is where the weather is changing: <strong>stormy or rainy</strong>.<br>
          • A city deep inside the <strong>warm air mass</strong> has nice, warm weather. A city deep inside the <strong>cold air mass</strong> is coldest.<br>
          • To guess the weather <strong>in a few days</strong>, look at which way the triangles or bumps point. The front is moving that way, so the cities in its path get the stormy weather next.<br>
          • Answering article questions? Use <strong>RACE</strong>: <strong>R</strong>estate the question, <strong>A</strong>nswer it, <strong>C</strong>ite evidence from the text, <strong>E</strong>xplain in your own words, in complete sentences.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">H = sunny, L = stormy ☀️🌧️</span>
        <div class="sg-def" style="background:#E3F2FD; border-left-color: var(--primary-blue);">
          A quick way to read the letters on a weather map (day 17):<br>
          • <strong>High pressure, H</strong> usually means <strong>clear skies</strong> and <strong>nice, sunny weather</strong>.<br>
          • <strong>Low pressure, L</strong> usually means <strong>cloudy skies</strong>, <strong>rain</strong>, and <strong>snow</strong> if temperatures are cold enough.<br>
          • The class diagram showed why: at the <strong>L</strong>, air is <strong>rising</strong> and the weather is <strong>wet</strong>. At the <strong>H</strong>, air is <strong>sinking</strong> and the weather is <strong>dry</strong>.
        </div>
      </div>

      <div class="sg-row">
        <span class="sg-label">Create a weather map 🖍️</span>
        <div class="sg-def" style="background:#E8F5E9;">
          <strong>Einstein Wonders:</strong> can you <strong>prepare</strong> a weather map? On a blank U.S. map, draw each item with the right symbol:<br>
          • <strong>Cold front:</strong> a blue line with <strong>triangles</strong> pointing the way it's moving (for example, from Canada toward North Dakota and Minnesota, the triangles point south).<br>
          • <strong>Warm front:</strong> a red line with <strong>bumps</strong> pointing the way it's moving (from Texas toward the Gulf of Mexico, the bumps point toward the Gulf).<br>
          • <strong>Stationary front:</strong> a line with <strong>red bumps on one side and blue triangles on the other</strong>.<br>
          • <strong>High-pressure system:</strong> a big <strong>H</strong>. <strong>Low-pressure system:</strong> a big <strong>L</strong>.<br>
          • <strong>Temperatures:</strong> color a band across the states (on the class maps, <strong>yellow</strong> = the 80s and <strong>purple</strong> = the 30s).<br>
          • Finish with a <strong>KEY</strong> that shows what every symbol and color means, so anyone can read your map.<br>
          (Weather Maps are due <strong>12/8</strong>; the Atmosphere test is <strong>12/10</strong>.)
        </div>
      </div>
    </div>

    <div class="highlight">
      <strong>Common mistake:</strong> Mixing up which air goes where. At a <strong>cold front</strong>, the cold air pushes <strong>under</strong> the warm air and shoves it up <strong>fast</strong> → <strong>short, heavy</strong> storms. At a <strong>warm front</strong>, the warm air slides <strong>over</strong> the cold air <strong>slowly</strong> → <strong>light rain for a long time</strong>. Remember: <strong>triangles = cold (blue)</strong>, <strong>bumps = warm (red)</strong>, and the symbols point the way the front is moving.
    </div>

    <div class="fun-fact">
      <span>💡</span>
      <div><strong>Einstein Wonders:</strong> Why are they called "fronts"? Air masses move the way <strong>warring armies</strong> moved during <strong>World War I</strong>. On the class map of the Western Front, the German and French armies pushed against each other along one line, just like a cold air mass and a warm air mass meeting at a front!</div>
    </div>
  `,

  miniCheck: [
    {
      question: "On a weather map, what does a blue line with triangles show?",
      options: ["A cold front", "A warm front", "A stationary front", "An occluded front"],
      correct: 0,
      explanation: "A line with points (triangles) shows a cold front. In color, cold fronts are blue."
    },
    {
      question: "What kind of weather does a warm front usually bring?",
      options: [
        "Drizzly, light rain for a long time, often with high clouds",
        "Heavy rain and lightning for a short time",
        "No clouds at all",
        "Tornadoes every time"
      ],
      correct: 0,
      explanation: "Warm fronts usually bring drizzly rain or scattered clouds, often with high clouds. The rain is light and lasts a long time."
    },
    {
      question: "Which front forms when a cold front and a warm front run into each other and neither can move the other?",
      options: ["Stationary front", "Occluded front", "Cold front", "Warm front"],
      correct: 0,
      explanation: "A stationary front is when the fronts stop moving because neither is powerful enough to move the other."
    },
    {
      question: "What causes wind?",
      options: [
        "Air moving from high-pressure areas to low-pressure areas",
        "Air moving from low-pressure areas to high-pressure areas",
        "Clouds bumping into each other",
        "The Moon pulling on the air"
      ],
      correct: 0,
      explanation: "Air flows from high pressure to low pressure. That movement of air is wind."
    },
    {
      question: "Jet streams are narrow bands of strong wind that blow in which direction?",
      options: ["West to east", "East to west", "North to south", "Straight up"],
      correct: 0,
      explanation: "Jet streams blow west to east, high in the troposphere."
    }
  ],

  chapterQuiz: [
    // --- Air masses and fronts ---
    {
      question: "What is an air mass?",
      options: [
        "A body of air with similar moisture, pressure and temperature",
        "The boundary between two clouds",
        "A narrow band of strong wind",
        "The weight of one cloud"
      ],
      correct: 0,
      explanation: "An air mass is a body of air with similar moisture, pressure and temperature."
    },
    {
      question: "What is a front?",
      options: ["The boundary between air masses", "The middle of an air mass", "The top of the troposphere", "A kind of cloud"],
      correct: 0,
      explanation: "A front is the boundary between air masses. Weather changes happen at fronts."
    },
    {
      question: "Why are weather fronts called \"fronts\"?",
      options: [
        "They move the way warring armies moved during World War I",
        "They are always at the front of a weather map",
        "They only happen in front of mountains",
        "A scientist named Front discovered them"
      ],
      correct: 0,
      explanation: "They're called fronts because they move similarly to how warring armies moved during WWI."
    },
    {
      question: "Where does the weather change the most?",
      options: ["At fronts", "In the middle of a high-pressure area", "Only over the poles", "Only at night"],
      correct: 0,
      explanation: "The area where air masses meet is a front, and weather changes happen at fronts."
    },
    {
      question: "Air over the Caribbean Sea becomes warm, and air over Alaska and northern Canada becomes cold. Which way do these air masses usually move?",
      options: [
        "The cold air moves south and the warm air moves north",
        "The cold air moves north and the warm air moves south",
        "Both stay exactly where they are",
        "Both move straight up into space"
      ],
      correct: 0,
      explanation: "The masses of cold air move south, and the masses of warm air move north. Where they meet is a front."
    },
    {
      question: "Why does the air near the equator get warmer than the air near the poles?",
      options: [
        "The Sun heats Earth's surface more near the equator",
        "The equator is closer to the Moon",
        "There is no air at the poles",
        "The poles have more jet streams"
      ],
      correct: 0,
      explanation: "The Sun heats Earth's surface more near the equator than at the poles."
    },

    // --- Cold front ---
    {
      question: "At a cold front, what happens to the warm air?",
      options: [
        "The cold air pushes under it and shoves it up very rapidly",
        "It slides slowly over the cold air in a long wedge",
        "It sinks below the cold air",
        "It stops moving forever"
      ],
      correct: 0,
      explanation: "A cold air mass pushes under the warm air and pushes it into the upper atmosphere very rapidly."
    },
    {
      question: "Which clouds does a cold front produce?",
      options: ["Cumulus or cumulonimbus", "Only cirrus", "No clouds", "Only fog"],
      correct: 0,
      explanation: "Cold fronts produce cumulus or cumulonimbus clouds and thunderstorms."
    },
    {
      question: "A cold front brings heavy rain and lightning for _____.",
      options: ["a short time", "a long time, like several days of drizzle", "no time at all", "a whole season"],
      correct: 0,
      explanation: "At a cold front, heavy rain and lightning occur for a short time."
    },
    {
      question: "When might a tornado develop at a cold front?",
      options: [
        "When the temperature difference between the air masses is large",
        "When both air masses are the same temperature",
        "Only when there is no wind",
        "Whenever a warm front is nearby"
      ],
      correct: 0,
      explanation: "If the temperature difference between the air masses is large, a tornado might develop."
    },
    {
      question: "At a cold front, the warm air is pushed up and cools. What happens next?",
      options: [
        "Water condenses and a thunderstorm occurs",
        "The air turns into an air mass of ice",
        "The jet stream stops",
        "The air becomes high pressure and dry"
      ],
      correct: 0,
      explanation: "The warm air cools, water condenses, and a thunderstorm occurs."
    },

    // --- Warm front ---
    {
      question: "At a warm front, how does the warm air move?",
      options: [
        "It slides over the top of the cold air in a long, slanting wedge",
        "It is shoved straight up very fast",
        "It pushes under the cold air",
        "It doesn't move at all"
      ],
      correct: 0,
      explanation: "The warm air slides over the top of the cold air in a long, slanting wedge, then rises and cools slowly."
    },
    {
      question: "Why does a warm front bring light rain for a long time?",
      options: [
        "The warm air rises and cools slowly, so water vapor condenses over a long time",
        "The cold air pushes the warm air up very rapidly",
        "Warm air can't hold any water",
        "The front stops moving"
      ],
      correct: 0,
      explanation: "The warm air rises and cools slowly, and water vapor condenses into liquid over a long time."
    },
    {
      question: "What does a warm front's symbol look like?",
      options: ["A red line with round bumps", "A blue line with triangles", "A purple line with triangles and bumps", "A large letter H"],
      correct: 0,
      explanation: "A warm front is a line with round bumps. In color, warm fronts are red."
    },
    {
      question: "What kind of clouds will you often see with a warm front?",
      options: ["High clouds", "Tall cumulonimbus thunderheads only", "Ground fog only", "No clouds ever"],
      correct: 0,
      explanation: "Warm fronts usually bring drizzly rain or scattered clouds, and you will often see high clouds."
    },

    // --- Symbols and direction ---
    {
      question: "On a weather map, what do the triangles on a cold front show?",
      options: [
        "The direction the cold front is moving",
        "Where the mountains are",
        "How many tornadoes there will be",
        "Where it is warmest"
      ],
      correct: 0,
      explanation: "The points show which direction the cold front is moving."
    },
    {
      question: "On a warm front symbol, which way is the front moving?",
      options: [
        "Toward the side with the bumps",
        "Away from the side with the bumps",
        "Always toward the north",
        "It isn't moving"
      ],
      correct: 0,
      explanation: "The side of the line with the bumps is the direction the warm front is moving."
    },
    {
      question: "On a color weather map, cold fronts are _____ and warm fronts are _____.",
      options: ["blue, red", "red, blue", "green, yellow", "purple, orange"],
      correct: 0,
      explanation: "When the map is in color, cold fronts are blue and warm fronts are red."
    },
    {
      question: "Which symbol shows a stationary front?",
      options: [
        "A line with red bumps on one side and blue points on the other",
        "A blue line with triangles all on one side",
        "A red line with bumps all on one side",
        "A purple line with triangles and bumps on the same side"
      ],
      correct: 0,
      explanation: "A stationary front is shown by a line with points on one side and bumps on the other."
    },
    {
      question: "Which symbol shows an occluded front?",
      options: [
        "A purple line with triangles and bumps on the same side",
        "A blue line with triangles",
        "A red line with bumps",
        "A red swirl with a dot in the middle"
      ],
      correct: 0,
      explanation: "The occluded front symbol is purple, with triangles and bumps on the same side of the line."
    },
    {
      question: "What does a red swirl symbol on a weather map stand for?",
      options: ["A tropical storm or hurricane", "A warm front", "High pressure", "A jet stream"],
      correct: 0,
      explanation: "That symbol is for a tropical storm or hurricane. The forecast is for extreme wind and rain."
    },

    // --- Stationary and occluded ---
    {
      question: "Why does a stationary front stop moving?",
      options: [
        "The fronts ran into each other and neither is powerful enough to move the other",
        "The wind stopped blowing everywhere",
        "The Sun went down",
        "A hurricane pushed it away"
      ],
      correct: 0,
      explanation: "At a stationary front, a cold front and a warm front have run into each other, and neither is powerful enough to move the other."
    },
    {
      question: "What weather often happens at a stationary front?",
      options: ["Clouds and precipitation at the front", "Clear skies everywhere", "Only extreme heat", "Only snow"],
      correct: 0,
      explanation: "Stationary fronts often have clouds and precipitation at the front."
    },
    {
      question: "How does an occluded front form?",
      options: [
        "A cold front catches up to another front, trapping a warm front",
        "A warm front stops and never moves again",
        "Two high-pressure areas meet",
        "A jet stream touches the ground"
      ],
      correct: 0,
      explanation: "An occluded front is a wedge of trapped air from a cold front catching up to another front, trapping a warm front. Precipitation happens."
    },
    {
      question: "Which front is made by FAST-moving cold air pushing into a warm air mass?",
      options: ["Cold front", "Warm front", "Stationary front", "Occluded front"],
      correct: 0,
      explanation: "A cold front is fast-moving cold air pushing into a warm air mass."
    },

    // --- H, L and wind ---
    {
      question: "On a weather map, what does a large letter L mean?",
      options: ["A low-pressure area", "A large cloud", "A line of storms", "A high-pressure area"],
      correct: 0,
      explanation: "Low-pressure areas are shown with a large letter L. High-pressure areas use a large H."
    },
    {
      question: "What is the weather usually like around a HIGH-pressure center?",
      options: ["Cool and dry", "Warm and rainy", "Stormy with tornadoes", "Foggy all day"],
      correct: 0,
      explanation: "High pressure goes with denser air, and denser air tends to be cool and dry."
    },
    {
      question: "Why is the weather around a low-pressure area often cloudy or rainy?",
      options: [
        "Warm air rises, cools and condenses into clouds, and it could start to rain",
        "Cold, dense air sinks and dries everything out",
        "Low pressure has no air in it",
        "The jet stream stops above it"
      ],
      correct: 0,
      explanation: "Low-pressure areas are warmer and moist. As the warm air rises, cools and condenses into clouds, it could start to rain."
    },
    {
      question: "A high-pressure area is next to a low-pressure area. Which way does the air move?",
      options: [
        "From the high-pressure area to the low-pressure area",
        "From the low-pressure area to the high-pressure area",
        "It doesn't move",
        "Straight down into the ground"
      ],
      correct: 0,
      explanation: "When a low is near a high, air moves from the high-pressure area to the low-pressure area. That movement is wind."
    },
    {
      question: "Why do meteorologists look for H's and L's on a weather map?",
      options: [
        "To figure out which way and how hard the wind will blow",
        "To find the hottest city",
        "To count the hurricanes",
        "To see where the mountains are"
      ],
      correct: 0,
      explanation: "Air flows from high to low pressure, creating wind, so the H's and L's show which way and how hard the wind will blow."
    },
    {
      question: "Low-pressure areas are usually _____ because low pressure goes with _____ air.",
      options: ["warmer and moist; less-dense", "cool and dry; denser", "cold and icy; heavier", "dry and windless; thicker"],
      correct: 0,
      explanation: "Low-pressure areas are usually warmer and moist, because low pressure is associated with less-dense air."
    },

    // --- Jet streams and forecasting ---
    {
      question: "Where are jet streams found?",
      options: ["High in the troposphere", "At ground level", "In the ocean", "Outside the atmosphere"],
      correct: 0,
      explanation: "Jet streams are narrow bands of strong wind high in the troposphere."
    },
    {
      question: "Which of these do jet streams impact?",
      options: ["Weather and air travel", "Only ocean tides", "Only earthquakes", "Nothing on Earth"],
      correct: 0,
      explanation: "Jet streams impact weather, air travel and many other things in our atmosphere."
    },
    {
      question: "Most big weather systems over the United States move in which direction?",
      options: ["West to east", "East to west", "South to north", "They don't move"],
      correct: 0,
      explanation: "Winds in the upper atmosphere blow west to east over most of the U.S., so most big weather systems move west to east."
    },
    {
      question: "A storm is over California today. If it follows the usual pattern, where is it more likely to go next?",
      options: ["East, toward the middle of the country", "West, out over the Pacific Ocean", "Straight north to the North Pole", "Nowhere; storms don't move"],
      correct: 0,
      explanation: "Most big weather systems in the U.S. move from west to east."
    },
    {
      question: "Which weather variables do meteorologists consider when making a forecast?",
      options: [
        "Air pressure, temperature, moisture and wind",
        "Moon phase, tides and stars",
        "Number of trees and cities",
        "Only the time of day"
      ],
      correct: 0,
      explanation: "Meteorologists consider weather variables such as air pressure, temperature, moisture and wind."
    },
    {
      question: "On one of the article's maps, air flows from a high over the Rocky Mountains toward a low over the Dakotas. What is the forecast?",
      options: ["Wind", "Clear and calm", "A hurricane", "Snow everywhere"],
      correct: 0,
      explanation: "Air moving from a high to a low is wind, so the forecast is for wind."
    },
    {
      question: "On one of the article's maps, a cold front meets a warm front, and warm, moist air rises and condenses. What is the forecast?",
      options: ["Rain", "Dry and sunny", "Wind only", "Extreme heat"],
      correct: 0,
      explanation: "Warm, moist air rising and condensing means the forecast is for rain."
    },

    // --- Reading the class weather maps ---
    {
      question: "A map shows a cold air mass to the north, a warm air mass to the south, and a cold front between them. Indianapolis sits right on the front. What weather is Indianapolis getting?",
      options: ["Stormy weather", "Nice, warm weather", "The coldest weather", "Calm, clear weather"],
      correct: 0,
      explanation: "Weather changes happen at fronts. A cold front brings thunderstorms, so the city right on the front is getting stormy weather."
    },
    {
      question: "On the same map, Denver is inside the warm air mass, away from the front. What is Denver's weather like right now?",
      options: ["Nice, warm weather", "Stormy weather", "The coldest weather", "A hurricane"],
      correct: 0,
      explanation: "A city inside the warm air mass, away from the front, has nice warm weather for now."
    },
    {
      question: "A map shows a warm air mass in the west and a cold air mass in the east, with a warm front between them. St. Louis is right on the front and Chicago is deep in the cold air. Which city might be getting rain?",
      options: ["St. Louis", "Chicago", "Neither city", "Both get a hurricane"],
      correct: 0,
      explanation: "The city right on the front is where the weather is changing. A warm front brings drizzly rain."
    },
    {
      question: "On that same map, which city is coldest: Los Angeles (in the warm air), St. Louis (on the front) or Chicago (deep in the cold air)?",
      options: ["Chicago", "Los Angeles", "St. Louis", "They're all the same"],
      correct: 0,
      explanation: "Chicago is deep inside the cold air mass, so it's the coldest."
    },
    {
      question: "How can you tell which cities will get stormy weather in a few days?",
      options: [
        "See which way the front's triangles or bumps point; the cities in its path are next",
        "Pick the city with the longest name",
        "Look for the city farthest from any front",
        "Fronts never move, so the weather won't change"
      ],
      correct: 0,
      explanation: "The symbols point in the direction the front is moving, so the cities in its path get the stormy weather next."
    },
    {
      question: "In the RACE strategy for answering questions, what does the C stand for?",
      options: ["Cite your evidence from the text", "Copy the article", "Color a picture", "Count the paragraphs"],
      correct: 0,
      explanation: "RACE = Restate the question, Answer it, Cite your evidence from the text, and Explain in your own words."
    },

    // --- Day 17: H = sunny, L = stormy ---
    {
      question: "A big H sits over your town on the weather map. What weather should you expect?",
      options: ["Clear skies and nice, sunny weather", "Cloudy skies and rain", "A hurricane", "Heavy snow all day"],
      correct: 0,
      explanation: "High pressure, H, usually means clear skies and nice, sunny weather."
    },
    {
      question: "A big L sits over your town in winter, and it's below freezing. What weather might you get?",
      options: ["Cloudy skies and snow", "Clear, sunny skies", "Hot and dry", "No weather at all"],
      correct: 0,
      explanation: "Low pressure, L, usually means cloudy skies and rain, and snow if temperatures are cold enough."
    },
    {
      question: "In the class diagram, what is the air doing at the L, and what is the weather like?",
      options: ["Rising air, wet weather", "Sinking air, dry weather", "Rising air, dry weather", "Sinking air, wet weather"],
      correct: 0,
      explanation: "At the L, air is rising and the weather is wet. At the H, air is sinking and the weather is dry."
    },
    {
      question: "In the class diagram, where was the air SINKING and the weather DRY?",
      options: ["At the H (high pressure)", "At the L (low pressure)", "Right on a warm front", "Inside the clouds"],
      correct: 0,
      explanation: "Sinking air goes with high pressure, H, and dry weather."
    },

    // --- Day 17: Create a weather map ---
    {
      question: "Your map says: draw a cold front moving from Canada to North Dakota and Minnesota. How should you draw it?",
      options: [
        "A blue line with triangles pointing south, toward North Dakota and Minnesota",
        "A red line with bumps pointing north, toward Canada",
        "A big letter H over Canada",
        "A purple line with no symbols"
      ],
      correct: 0,
      explanation: "A cold front is a blue line with triangles, and the triangles point the way the front is moving: south from Canada."
    },
    {
      question: "Your map says: draw a warm front moving from Texas to the Gulf of Mexico. Which way should the bumps point?",
      options: ["Toward the Gulf of Mexico", "Toward Canada", "Toward California", "The bumps don't point any way"],
      correct: 0,
      explanation: "A warm front is a red line with bumps, and the bumps point the way it's moving: toward the Gulf of Mexico."
    },
    {
      question: "How do you draw a stationary front on your weather map?",
      options: [
        "A line with red bumps on one side and blue triangles on the other",
        "A blue line with triangles on one side only",
        "A red line with bumps on one side only",
        "A big letter S"
      ],
      correct: 0,
      explanation: "A stationary front has bumps on one side and points on the other: red bumps and blue triangles."
    },
    {
      question: "Your map says: put a high-pressure system in southern Arizona and a low-pressure system in Maine. What do you draw?",
      options: [
        "A big H in southern Arizona and a big L in Maine",
        "A big L in southern Arizona and a big H in Maine",
        "Blue triangles in Arizona and red bumps in Maine",
        "A red swirl in both places"
      ],
      correct: 0,
      explanation: "High pressure is shown with a large H and low pressure with a large L."
    },
    {
      question: "On your finished weather map, Maine has an L and Arizona has an H. Which state is more likely to have sunny weather?",
      options: ["Arizona", "Maine", "Both will be stormy", "Neither, you can't tell anything"],
      correct: 0,
      explanation: "H usually means clear skies and sunny weather, so Arizona. L in Maine usually means clouds and rain."
    },
    {
      question: "Why does every weather map need a KEY?",
      options: [
        "It shows what each symbol and color means, so anyone can read the map",
        "It unlocks the map",
        "It lists the state capitals",
        "It tells you the date of the test"
      ],
      correct: 0,
      explanation: "A key explains the symbols and colors, like which color shows temperatures in the 80s or what the triangles mean."
    }
  ],

  skills: [
    {
      key: "four-fronts",
      label: "Cold, warm, stationary & occluded fronts",
      remember: "Cold front (blue triangles): fast cold air pushes under warm air and shoves it up quickly → cumulus/cumulonimbus, thunderstorms, heavy rain and lightning for a short time; maybe a tornado. Warm front (red bumps): warm air slides over cold air in a long wedge → drizzly, light rain for a long time, high clouds. Stationary (red bumps one side, blue points the other): fronts stop; neither can move the other → clouds and precipitation. Occluded (purple, both on one side): a cold front catches up and traps a warm front → precipitation.",
      workedExample: "▲▲▲ blue → cold → short, heavy storms\n◗◗◗ red → warm → long, light rain\n▲◗ purple same side → occluded"
    },
    {
      key: "front-symbols-direction",
      label: "Reading front symbols on a map",
      remember: "Triangles (points) = cold front, bumps = warm front. The points or bumps show the direction the front is moving. Color maps: cold = blue, warm = red. A city on a front gets changing, stormy weather; cities in the front's path get it next.",
      workedExample: "Cold front with triangles pointing south → cities south of it get storms next\nCity on the front → stormy now"
    },
    {
      key: "high-low-wind",
      label: "H, L and wind",
      remember: "H = high pressure: denser air, usually cool and dry. L = low pressure: less-dense air, usually warmer and moist, windy and maybe rainy (warm air rises, cools, condenses). Air moves from high to low pressure; that movement is wind.",
      workedExample: "High over the Rockies, low over the Dakotas → air flows high → low → forecast: wind"
    },
    {
      key: "jet-streams-forecasting",
      label: "Jet streams & forecasting",
      remember: "Jet streams are narrow bands of strong wind blowing west to east high in the troposphere; they impact weather and air travel. Most big U.S. weather systems move west to east. Meteorologists consider air pressure, temperature, moisture and wind. A red swirl = tropical storm or hurricane (extreme wind and rain).",
      workedExample: "Storm over California today → likely moving east\nRed swirl symbol → hurricane → extreme wind and rain"
    },
    {
      key: "create-weather-map",
      label: "H vs. L weather & creating a weather map",
      remember: "H usually means clear skies and nice, sunny weather (sinking air, dry). L usually means cloudy skies, rain, and snow if it's cold enough (rising air, wet). To make a map: blue triangles = cold front, red bumps = warm front, both on opposite sides = stationary, big H and L for pressure systems, colored bands for temperatures, and a key that explains it all.",
      workedExample: "Cold front Canada → Minnesota: blue line, triangles pointing south\nH in Arizona → sunny\nL in Maine → cloudy, rain or snow"
    }
  ]
};
