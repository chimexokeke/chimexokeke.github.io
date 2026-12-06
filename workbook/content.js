/* Chimex Game Design Workbook: all wording lives here.
   Edit questions, help text and the reference library in this file; app.js only renders it.

   Question fields:
     id     unique key (answers are saved under it; don't rename once you have saved work)
     q      the question
     label  short name used in the finished GDD
     why    why the question matters
     ex     a short example
     type   text | long | list | chips | scale | select | pickidea
     ref    for chips: key of a list in WB.refs
     must   true = shows a reminder in the GDD stage while empty (never blocks anything)
     one    true = included in the one-page design
*/
window.WB = {};

/* ---------------------------------------------------------------- reference library */
WB.refs = {
  designthinking: {
    group: "Design thinking", title: "The design thinking loop",
    desc: "Five steps, repeated as many times as you can. The workbook follows them: Spark = Empathize, Choose = Define, Ideate, then Prototype and Test.",
    items: [
      ["Empathize", "Look for rich stories from your own life and from your players. Understand before you invent."],
      ["Define", "Turn what you found into one clear point of view: who, what they need, and the insight behind it."],
      ["Ideate", "Go wide. Lots of ideas, no judging. ‘Yes, and…’ instead of ‘no, but…’."],
      ["Prototype", "Build to learn, not to last. The cheapest thing that answers your question."],
      ["Test", "Show, don't tell. Watch people play, then start the loop again."]
    ]
  },
  doublediamond: {
    group: "Design thinking", title: "Double diamond",
    desc: "Diamond 1 is ‘design the right thing’ (research). Diamond 2 is ‘design the thing right’ (design). Each diamond opens wide, then narrows.",
    items: [
      ["Discover", "Open up: insight into the problem. (Spark)"],
      ["Define", "Narrow down: scope the focus into a problem definition. (Choose)"],
      ["Develop", "Open up again: potential solutions, prototypes. (Concept → World)"],
      ["Deliver", "Narrow to solutions that work; release and listen to feedback. (Scope → Test)"]
    ]
  },
  engagement: {
    group: "Design thinking", title: "Player engagement rules of thumb",
    items: [
      ["Clear goal", "Players always know what to do, and succeeding feels meaningful."],
      ["Balanced challenge", "Hard enough to matter, never so daunting they give up."],
      ["Clear feedback", "Every action gets a response the player can learn from."],
      ["Simple first, then accelerate", "Start with an easy task, then raise the challenge steadily."],
      ["Sub-goals", "Break the main goal into steps: to open the door (goal), find the key (sub-goal)."]
    ]
  },
  experiences: {
    group: "Experience & feeling", title: "Essential experiences",
    desc: "What do you want the player to have lived through? Pick one or two; you can mix.",
    items: [
      ["Challenge & mastery", "Overcome obstacles, sharpen skills and feel accomplished."],
      ["Exploration & discovery", "Wonder and curiosity while uncovering places, lore and mechanics."],
      ["Creativity & expression", "Express yourself by choosing, customising or building."],
      ["Social connection & competition", "Cooperate with, perform for, or compete against others."],
      ["Immersion & storytelling", "Pulled in emotionally by narrative, atmosphere and role-play."],
      ["Freedom & agency", "In control of your own journey, making choices that matter."],
      ["Escapism & relaxation", "Unwind with calm activities, away from real-life stress."],
      ["Surprise & experimentation", "Intrigued by unexpected mechanics, physics or sandbox play."],
      ["Fear & tension", "Suspense, anxiety or dread."],
      ["Power & domination", "Feel strong, influential and in control."],
      ["Rhythm & flow", "Locked into a beat or pattern, body and game moving as one."],
      ["Belonging & nostalgia", "Recognising your own culture, home or childhood in the game."]
    ]
  },
  emotions: {
    group: "Experience & feeling", title: "Emotions",
    items: [
      ["Joy", "Happiness and satisfaction."], ["Excitement", "Thrill and adrenaline."],
      ["Tension", "Stress and anxiety."], ["Fear", "Horror and dread."],
      ["Triumph", "Achievement and pride."], ["Sadness", "Loss and empathy."],
      ["Curiosity", "Wonder and exploration."], ["Guilt", "Regret and responsibility."],
      ["Relaxation", "Calm and comfort."], ["Frustration", "Anger and rage (use carefully!)."],
      ["Connection", "Social bonding and camaraderie."], ["Nostalgia", "Warmth and memory."],
      ["Awe", "Feeling small before something beautiful or huge."]
    ]
  },
  tones: {
    group: "Experience & feeling", title: "Tones",
    desc: "The overall emotional feel, built from art style, music, writing and mechanics together.",
    items: [
      ["Lighthearted & whimsical", "Fun, cheerful, sometimes silly. Bright colours, playful characters."],
      ["Serious & dramatic", "Heavy themes, deep emotions, character arcs and moral dilemmas."],
      ["Dark & gritty", "Harsh, grim or unsettling worlds. Violence, corruption, survival."],
      ["Epic & heroic", "Grand adventures, legendary heroes, larger-than-life battles."],
      ["Mysterious & thought-provoking", "Secrets, symbolism and deep lore that make players question things."],
      ["Humorous & satirical", "Makes players laugh: slapstick, sarcasm or parody."],
      ["Horror & psychological", "Fear, unease or paranoia."],
      ["Relaxing & meditative", "No stress, low stakes, peaceful vibes."],
      ["Surreal & dreamlike", "Strange, abstract, otherworldly; defies logic."],
      ["Tragic & bittersweet", "Beauty and sorrow mixed; joy and sadness together."],
      ["Warm & celebratory", "Festive, communal, proud; the feeling of a good party or ceremony."]
    ]
  },
  aesthetics: {
    group: "Experience & feeling", title: "MDA: Aesthetics (what the player feels)",
    desc: "In MDA the designer builds Mechanics → Dynamics → Aesthetics, but the player experiences it the other way: Aesthetics first. So design backwards: choose the aesthetics, then find dynamics and mechanics that create them.",
    items: [
      ["Sensation", "Game as sense-pleasure: sights, sounds, touch, awe."],
      ["Fantasy", "Game as make-believe: being someone or somewhere else."],
      ["Narrative", "Game as drama: a story that unfolds."],
      ["Challenge", "Game as obstacle course: overcoming tough obstacles."],
      ["Fellowship", "Game as social framework: playing with others."],
      ["Discovery", "Game as uncharted territory: uncovering secrets."],
      ["Expression", "Game as self-discovery: the player's creativity."],
      ["Submission", "Game as pastime: relaxing, low-effort engagement."]
    ]
  },
  dynamics: {
    group: "Mechanics & rules", title: "MDA: Dynamics (what happens when people play)",
    desc: "Dynamics are the behaviour that emerges when players meet the mechanics over time.",
    items: [
      ["Challenge & mastery", "Players improve over time against harder obstacles."],
      ["Risk vs reward", "Players weigh risks against potential gains."],
      ["Emergent play", "Players discover strategies you didn't plan."],
      ["Economy & resource management", "Players spend and save limited resources."],
      ["Exploration & discovery", "Players seek hidden areas, secrets and lore."],
      ["Progression & power growth", "Players grow stronger: a zero-to-hero journey."],
      ["Social & competitive interaction", "Cooperation, rivalry, performing for others, deception."],
      ["Tension & survival", "High stakes create fear or anxiety."],
      ["Puzzle solving & logic", "Players analyse, deduce and solve."],
      ["Expression & creativity", "Players customise, build or tell stories."],
      ["Timing & rhythm", "Players read patterns and act on the beat."]
    ]
  },
  mechanics: {
    group: "Mechanics & rules", title: "MDA: Mechanics families",
    desc: "The rules, logic and systems that make the game work.",
    items: [
      ["Core interaction", "Movement, combat, stealth, puzzles, crafting, building, dialogue choices."],
      ["Resource management", "Health/stamina, inventory, currency, energy, time."],
      ["Progression & growth", "Levelling, skill trees, upgrades, quests and objectives."],
      ["Risk & reward", "Permadeath, gambles, high-risk high-reward choices."],
      ["Social / multiplayer", "Co-op, PvP, trading, guilds, social deception."],
      ["Exploration & discovery", "Open worlds, secrets, collectibles, procedural generation, fog of war."],
      ["AI & environment", "Enemy behaviour, weather, day/night, physics."],
      ["Narrative & choice", "Branching dialogue, morality, multiple endings."],
      ["Timing & rhythm", "Beat matching, quick-time events, combos on a tempo."],
      ["Scoring & ranking", "Points, grades, combos, leaderboards, star ratings."]
    ]
  },
  formal: {
    group: "Mechanics & rules", title: "Formal elements (what every game is made of)",
    items: [
      ["Players", "How many, and how they relate: solo, co-op, team, versus."],
      ["Objectives", "What players are trying to achieve, plus sub-goals."],
      ["Procedures", "The actions: starting, progression, special actions, resolving."],
      ["Rules", "What players can and can't do, and what happens when they do."],
      ["Resources", "Valuable, scarce things: lives, time, money, items, health."],
      ["Conflict", "What stands between the player and the goal: obstacles, opponents, dilemmas."],
      ["Boundaries", "What separates the game from the rest of the world: space, time, the screen."],
      ["Outcome", "How it ends: win, lose, rank, score, or no end at all."]
    ]
  },
  ruletypes: {
    group: "Mechanics & rules", title: "Three kinds of rules",
    items: [
      ["Operational rules", "The rules the player is told: what to do and what happens. How are they presented?"],
      ["Constitutive rules", "The hidden logic under the hood: scoring maths, AI behaviour, physics, win conditions."],
      ["Implied rules", "Unwritten etiquette: fair play, no cheating, cultural expectations."]
    ]
  },
  procedures: {
    group: "Mechanics & rules", title: "Procedures",
    items: [
      ["Starting", "How does the game begin? Setup, intro, first action."],
      ["Progression of action", "What does the player keep doing once it starts?"],
      ["Special actions", "Actions only available in certain conditions or states."],
      ["Resolving", "How does it end and close?"]
    ]
  },
  verbsmethod: {
    group: "Mechanics & rules", title: "Designing with verbs",
    items: [
      ["1. Core verbs", "Simple actions the player does often: run, jump, collect, tap, hold. Their combination is the foundation."],
      ["2. Modifiers", "Add adverbs and contexts for depth: jump → double jump, wall jump, glide; shoot → charge shot, rapid fire."],
      ["3. Mechanics", "Verb + rule = mechanic. ‘Hold the button longer to jump higher.’ ‘Touching a wall lets you jump off it.’"],
      ["4. Challenges", "Use the verbs to shape the challenges: every puzzle or obstacle should be solved with your verbs."]
    ]
  },
  rhetoric: {
    group: "Mechanics & rules", title: "Procedural rhetoric",
    desc: "Games argue through their rules, not only their words or pictures. How the player succeeds, struggles or fails makes a point about the real world.",
    items: [
      ["Papers, Please (2013)", "You check documents at a border post. Tedious rules, time pressure and moral dilemmas make you feel how bureaucracy dehumanises."],
      ["This War of Mine (2014)", "You keep civilians alive in a besieged city. Scarcity forces you to steal or let others suffer, arguing against the glamour of war."],
      ["Your turn", "Write the sentence: ‘By making the player ___, the game shows that ___.’"]
    ]
  },
  values: {
    group: "Mechanics & rules", title: "Design values (pillar ideas)",
    desc: "Pillars are the 3 principles every feature must serve. These common values can inspire yours; make yours specific to your game.",
    items: [
      ["Clarity & readability", "Players always understand what is happening."],
      ["Autonomy & agency", "Players feel their choices matter; no single ‘right’ way."],
      ["Meaningful challenge", "Fair, rewarding difficulty; skill growth is part of the loop."],
      ["Feedback & reward loop", "Instant feedback; rewards match effort."],
      ["Immersion & fantasy", "The world feels believable and engaging."],
      ["Depth through simplicity", "Easy to learn, hard to master."],
      ["Emotional impact", "The game makes the player feel something."],
      ["Iteration & playtesting", "The game evolves through player feedback."]
    ]
  },
  motivations: {
    group: "Player & challenge", title: "Player motivations",
    items: [
      ["Achiever", "Wants goals, completion, high scores and ranks."],
      ["Explorer", "Wants to see everything, find secrets, understand systems."],
      ["Socialiser", "Wants to play with and around other people."],
      ["Competitor", "Wants to beat other players."],
      ["Creator", "Wants to build, customise and express."],
      ["Story seeker", "Wants characters, drama and meaning."],
      ["Relaxer", "Wants calm, cosy, low-pressure play."],
      ["Performer", "Wants to show off a skill in front of others."]
    ]
  },
  challenges: {
    group: "Player & challenge", title: "Types of challenge",
    items: [
      ["Cognitive", "Puzzles, riddles, strategy. Tests problem-solving and critical thinking."],
      ["Physical / dexterity", "Platforming, fighting, racing, rhythm. Tests reflexes, timing and coordination."],
      ["Emotional", "Moral decisions, pressure, survival. Tests decision-making and endurance."],
      ["Social", "Co-op, multiplayer, deception. Tests teamwork and communication."],
      ["Exploration", "Treasure hunts, open worlds, secrets. Tests curiosity and attention to detail."],
      ["Resource management", "Crafting, inventory, economy. Tests planning and prioritising."],
      ["Stealth", "Sneaking, avoiding, silent takedowns. Tests patience and timing."],
      ["Combat", "Boss fights, arenas, tactics. Tests reaction time and tactical thinking."],
      ["Time-based", "Speedruns, timed puzzles, deliveries. Tests speed and precision."],
      ["Memory & pattern", "Remember sequences, read patterns. Tests memory and recognition."],
      ["Narrative / choice", "Branching stories, alignment. Tests moral reasoning and empathy."],
      ["Environmental", "Hazards, terrain, disasters. Tests awareness and adaptability."]
    ]
  },
  decisions: {
    group: "Player & challenge", title: "Kinds of decisions",
    items: [
      ["Tactical", "Moment-to-moment choices."], ["Strategic", "Long-term planning."],
      ["Narrative", "Story choices."], ["Moral & ethical", "Right vs wrong, grey areas."],
      ["Resource", "What to spend, save or sacrifice."], ["Progression & customisation", "How to grow or look."],
      ["Social", "Who to trust, help or betray."], ["Exploration", "Where to go next."],
      ["Puzzle", "Which solution to try."], ["Combat & encounter", "Fight, flee or sneak."],
      ["Time-based", "Act now or wait."], ["Meta & replay", "Which mode, difficulty or path next time."]
    ]
  },
  skills: {
    group: "Player & challenge", title: "Skill, strategy and chance",
    desc: "Most games mix all three. Skill is execution, strategy is planning, chance is uncertainty the player doesn't control.",
    items: [
      ["Skill: dexterity & reflexes", "Fast, precise control."], ["Skill: timing", "Acting at exactly the right moment."],
      ["Skill: memory", "Learning and recalling patterns."], ["Strategy: planning", "Choosing moves carefully."],
      ["Strategy: resources", "Managing what you have."], ["Strategy: positioning", "Where you put units or yourself."],
      ["Chance: dice & shuffles", "Random rolls and draws."], ["Chance: random generation", "Levels, loot, encounters."],
      ["Chance: critical hits", "Random spikes in outcome."]
    ]
  },
  juice: {
    group: "Player & challenge", title: "Feedback & juice checklist",
    desc: "Juice = extra feedback that makes actions feel good. Every important action should get several of these.",
    items: [
      ["Sound on every action", "Distinct sounds for right, wrong, great."], ["Particles", "Sparks, confetti, dust, glow."],
      ["Screen shake / camera kick", "Small, short, for impact."], ["Hit-stop", "Freeze a few frames on a big moment."],
      ["Squash & stretch", "Animate UI and objects with life."], ["Colour flash", "Flash white/gold on success, red on miss."],
      ["Pop-up text", "‘Perfect!’, ‘+100’, combo counters."], ["Haptics", "Phone vibration on hits (mobile)."],
      ["Anticipation & follow-through", "Wind-ups before, settle after."], ["Crowd / character reactions", "NPCs cheer, wince, dance."],
      ["Music response", "Layers that add or drop with performance."], ["Easing", "Nothing moves linearly."]
    ]
  },
  interest: {
    group: "Player & challenge", title: "Interest curve",
    desc: "A good session rises and falls, with an overall upward trend.",
    items: [
      ["Hook", "Grab attention in the first seconds."], ["Rise", "Teach and build."],
      ["Rest", "A short breather or reward."], ["Rise again", "New twist, higher stakes."],
      ["Climax", "The biggest moment."], ["Resolution", "Wind down; show the result; make them want another go."]
    ]
  },
  playtest: {
    group: "Scope & testing", title: "Playtest questions",
    desc: "Watch first, ask after. Don't explain the game while they play.",
    items: [
      ["What were you trying to do?", "Checks if the goal is clear."],
      ["What was the most fun moment?", "Finds what to protect."],
      ["When were you confused or bored?", "Finds what to fix."],
      ["What would you change?", "Collects ideas (treat as symptoms, not solutions)."],
      ["Would you play again? Why?", "Checks replay value."],
      ["How did it make you feel?", "Checks the intended aesthetic."],
      ["Describe the game to a friend in one sentence.", "Checks your logline."]
    ]
  },
  moscow: {
    group: "Scope & testing", title: "MoSCoW",
    desc: "You don't need everything. Sort every feature into one of four boxes.",
    items: [
      ["Must have", "Without it, there is no game. This is your MVP."],
      ["Should have", "Important; adds a lot, but the game works without it."],
      ["Could have", "Nice extras if time allows."],
      ["Won't have (this time)", "Agreed out of scope. Writing it down stops scope creep."]
    ]
  },
  mvp: {
    group: "Scope & testing", title: "Minimum viable product",
    desc: "The simplest version of your game that works and is fun.",
    items: [
      ["Minimum", "The most bare-bones foundation possible."],
      ["Viable", "Good enough that real players get the point and enjoy it."],
      ["Product", "Something tangible people can actually play."],
      ["Grey-box test", "If it's not fun with cubes and placeholder sound, art won't save it."]
    ]
  },
  themes: {
    group: "World & tone", title: "Themes",
    items: [
      ["Survival", ""], ["Heroism & sacrifice", ""], ["Identity & self-discovery", ""], ["Isolation & loneliness", ""],
      ["War & conflict", ""], ["Love & relationships", ""], ["Power & corruption", ""], ["Human nature & morality", ""],
      ["Technology & its impact", ""], ["Freedom & choice", ""], ["Justice & revenge", ""], ["Fate & free will", ""],
      ["Fantasy & escapism", ""], ["Justice & tyranny", ""], ["Family & home", ""], ["Faith & hope", ""],
      ["Community & celebration", ""], ["Growing up", ""], ["Migration & belonging", ""], ["Nature & environment", ""],
      ["Grief & healing", ""], ["Tradition & change", ""], ["Trust", ""], ["Performance & pressure", ""]
    ]
  },
  contexts: {
    group: "World & tone", title: "Contexts",
    items: [
      ["Narrative", "Story, lore, characters: the player's role, purpose and motivation."],
      ["Thematic", "Core themes and messages that shape tone and atmosphere."],
      ["Mechanical", "How the systems shape how the player sees the world."],
      ["Spatial", "The physical world: level design, open or linear, abstract or real."],
      ["Social", "How players relate: cooperative, competitive, emergent."],
      ["Psychological", "The mindset the game puts players in: fear, joy, curiosity…"],
      ["Historical & cultural", "Real events, cultures and places; authenticity matters."],
      ["Ethical & moral", "Choices with consequences, often grey rather than black and white."]
    ]
  },
  pov: {
    group: "World & tone", title: "Point of view / camera",
    items: [
      ["First-person", "For immersion."], ["Third-person", "See your character."],
      ["Over-the-shoulder", "Close third-person."], ["Top-down", "Bird's-eye view."],
      ["Isometric", "Angled top view; strong visual appeal."], ["Side-scrolling (2D)", "Classic side view."],
      ["Fixed camera", "Composed shots, like a stage or film."], ["Front-facing / screen-space", "UI-driven, e.g. rhythm or card games."],
      ["VR", "Total immersion."]
    ]
  },
  genres: {
    group: "World & tone", title: "Genres",
    items: [
      ["Action", ""], ["Platformer", ""], ["Rhythm / music", ""], ["Puzzle", ""], ["Adventure", ""], ["RPG", ""],
      ["Strategy", ""], ["Simulation", ""], ["Narrative / story", ""], ["Survival", ""], ["Horror", ""], ["Racing", ""],
      ["Sports", ""], ["Fighting", ""], ["Party", ""], ["Idle", ""], ["Roguelike", ""], ["Stealth", ""], ["Shooter", ""],
      ["Sandbox / building", ""], ["Cosy / life sim", ""], ["Hyper-casual", ""], ["Quick-time / reaction", ""]
    ]
  },
  platforms: {
    group: "World & tone", title: "Platforms & controls",
    items: [
      ["Mobile (portrait)", "One thumb; short sessions."], ["Mobile (landscape)", "Two thumbs; touch zones."],
      ["Tablet", "Bigger touch area."], ["PC: keyboard & mouse", ""], ["Controller (PC / console)", ""],
      ["Web browser", "Instant play, small download."], ["VR", ""], ["Playable ad", "Tiny file, 30–60 s."]
    ]
  }
};

/* ---------------------------------------------------------------- idea generator */
WB.combiner = {
  verbs: ["tap", "hold", "swipe", "jump", "climb", "dance", "sing", "play an instrument", "cook", "deliver", "hide", "sneak", "chase", "build", "repair", "sort", "trade", "bargain", "grow", "protect", "guide", "balance", "draw", "photograph", "listen", "remember", "throw", "catch", "carry", "steer", "pray", "persuade", "clean", "decorate", "match", "shout", "whisper"],
  themes: WB.refs.themes.items.map(i => i[0]),
  settings: ["a Lagos market at closing time", "a danfo bus in traffic", "a school assembly hall", "a village during harmattan", "a church on Christmas Eve", "a wedding party", "a Helsinki sauna", "a Lapland forest at night", "a rooftop in the rain", "a hospital night shift", "a tiny kitchen", "a football pitch", "a recording studio", "a lighthouse", "a family compound", "an exam hall", "a moving train", "a museum after closing", "a fishing boat", "a festival stage", "the inside of a phone", "a grandmother's memories", "an airport queue", "a space station", "a candle-lit power cut (NEPA took light)"],
  twists: ["with only one button", "with no words at all", "in under 2 minutes", "played by two people on one phone", "where failing is part of the fun", "told backwards", "where the music is the level", "where you're the villain", "where you can't see, only hear", "as a playable ad", "with a crowd watching you", "where every mistake changes the ending", "in a single room", "where time only moves when you move", "where you help someone else win", "with a strict ranking at the end", "as a cosy game", "as a horror game", "with real-world cultural detail", "where the controls are the story"]
};
WB.constraints = [
  "One-button game", "No text on screen", "Under 2 minutes per session", "Only sound as feedback", "Played with one thumb",
  "Must use a real place you know", "Two players, one device", "No enemies", "No death or game over", "Everything is a song",
  "The player is not human", "Teach without a tutorial", "One screen only", "Every action has a cost", "Make it about your grandparents",
  "Built in a weekend", "Must make someone laugh", "Use only 3 colours", "Losing is funnier than winning", "A game about waiting"
];

/* ---------------------------------------------------------------- stages and questions */
WB.phases = ["Find the idea", "Shape the game", "Make it real", "Finish"];

WB.stages = [
  {
    id: "setup", num: 0, phase: 0, title: "Setup",
    intro: "Before the creative work, write down the facts you're working with. Constraints are your friend: they make ideas sharper.",
    qs: [
      { id: "maker_why", q: "Why are you making this game?", label: "Why we're making it", why: "Your own goal (learning, a portfolio piece, a jam, a commercial release) decides how big and polished it needs to be.", ex: "A short portfolio piece showing gameplay animation and a complete game loop.", type: "long" },
      { id: "team", q: "Who is making it, and who does what?", label: "Team", why: "Design to your team's strengths. A solo animator should design a game where animation shines.", ex: "Me (design, art, animation) + Claude (code, audio pipeline).", type: "long" },
      { id: "deadline", q: "Deadline or event", label: "Deadline", why: "Time is the biggest constraint of all.", ex: "Playable by 20 December, for Christmas.", type: "text" },
      { id: "platform", q: "Platform(s)", label: "Platform", why: "The platform shapes controls, session length, screen size and art budget.", type: "chips", ref: "platforms", must: true, one: true },
      { id: "engine", q: "Engine and main tools", label: "Engine & tools", ex: "Unity 6 URP, Blender, ElevenLabs.", type: "text" },
      { id: "playtime", q: "Target playtime", label: "Playtime", why: "A 3-minute game and a 30-hour game are designed completely differently.", ex: "3–5 minutes per performance.", type: "text", one: true }
    ]
  },
  {
    id: "spark", num: 1, phase: 0, title: "Spark", sub: "Empathize",
    intro: "Great game ideas come from things you actually care about. Don't think about games yet. Write freely about your life, your culture and what moves you. Short notes are fine.",
    qs: [
      { id: "memories", q: "Which moments from your life still make you feel something?", label: "Memories", why: "A real, specific memory is more original than any genre.", ex: "The school carol night: the whole hall singing, and my nerves before my flute solo.", type: "long" },
      { id: "culture", q: "What places, traditions, foods, sounds or sayings from your culture have you never seen in a game?", label: "Culture & places", why: "Your culture is your unfair advantage: nobody else can make that game as well as you.", ex: "Owambe parties, danfo buses, harmattan mornings, ‘NEPA has taken light’.", type: "long" },
      { id: "feelings", q: "What feelings do you want to understand or share?", label: "Feelings", ex: "The pride of performing well in front of your family.", type: "long" },
      { id: "systems", q: "What everyday systems seem unfair, funny or strange to you?", label: "Systems", why: "Systems are already half a game: they have rules, goals and conflict. They also give you something to say (procedural rhetoric).", ex: "Queues, exam rankings, traffic, how families share one TV.", type: "long" },
      { id: "skills", q: "What do you love doing or know deeply?", label: "Skills & passions", ex: "Animation, music, football, cooking.", type: "long" },
      { id: "people", q: "Who would you love to make a game for, and what do they need?", label: "Who it's for", ex: "Nigerian friends abroad who miss Christmas at home.", type: "long" },
      { id: "themes", q: "Which themes keep showing up in your notes?", label: "Themes", type: "chips", ref: "themes" },
      { id: "hmw", q: "Turn your strongest notes into ‘How might we…?’ questions", label: "How might we…", why: "‘How might we’ turns a feeling into a design problem you can solve.", ex: "How might we let players feel the pride of a school carol performance?", type: "list" }
    ]
  },
  {
    id: "ideate", num: 2, phase: 0, title: "Ideate", sub: "Go wide",
    intro: "Quantity first. Write every idea, even silly ones; bad ideas lead to good ones. Use the generator and constraint cards when you get stuck, then rewrite what they give you in your own words.",
    tool: "combiner",
    qs: [
      { id: "ideas", q: "Your idea list (aim for 10+, one line each)", label: "Ideas", why: "Your first idea is rarely your best. The good ones usually appear after idea 7.", ex: "A flute game where you play lights on the beat at a school carol.", type: "list", must: true },
      { id: "push", q: "Push one idea further: what if it were the opposite, tiny, huge, multiplayer, or told without words?", label: "Pushed idea", type: "long" }
    ]
  },
  {
    id: "choose", num: 3, phase: 0, title: "Choose", sub: "Define",
    intro: "Now judge. Score your ideas honestly, pick one, and write a point-of-view statement that keeps you on track for the rest of the project.",
    tool: "scoring",
    qs: [
      { id: "chosen", q: "Which idea are you taking forward?", label: "Chosen idea", type: "pickidea", must: true, one: true },
      { id: "why_this", q: "Why this one? What excites you most about it?", label: "Why this idea", type: "long" },
      { id: "pov", q: "Point-of-view statement", label: "Point of view", why: "One sentence linking the player, the feeling and the insight. Come back to it whenever you're unsure.", ex: "Players who miss home want to feel the pride of performing at a Nigerian school carol by playing the flute on the beat, because music is how we celebrate together.", type: "long", must: true, one: true, placeholder: "Players who ___ want to feel ___ by ___, because ___." },
      { id: "risky", q: "What's the biggest question this idea must answer to work?", label: "Riskiest assumption", why: "Prototype this first.", ex: "Is tapping lights on a phone fun enough to feel like playing a flute?", type: "long" }
    ]
  },
  {
    id: "concept", num: 4, phase: 1, title: "Concept",
    intro: "Describe the game so clearly that a stranger gets it. If you can't say it simply, the design isn't clear yet.",
    qs: [
      { id: "logline", q: "Logline: the game in one sentence", label: "Logline", ex: "Play the flute at your school's Christmas carol: hit the lights on the beat and earn your place in the final song.", type: "long", must: true, one: true },
      { id: "highconcept", q: "High concept: ‘X meets Y’, or ‘a game where you…’", label: "High concept", ex: "A rhythm game where every section you play is stitched into the finished song.", type: "text", one: true },
      { id: "genre", q: "Genre(s)", label: "Genre", type: "chips", ref: "genres", one: true },
      { id: "player", q: "Who is the player? Age, taste, where and when they play", label: "Target player", why: "Design for a specific person, not ‘everyone’.", ex: "Casual mobile players 12–40, short sessions at home over the holidays.", type: "long", must: true, one: true },
      { id: "motivation", q: "Which player motivations does it serve?", label: "Player motivations", type: "chips", ref: "motivations" },
      { id: "controls", q: "How does the player control it on that platform?", label: "Controls", why: "On mobile especially: thumbs, screen zones, no tiny targets.", ex: "Landscape, both thumbs: tap and hold six flute holes.", type: "long", must: true, one: true },
      { id: "experience", q: "Essential experience: pick 1–2", label: "Essential experience", type: "chips", ref: "experiences", must: true, one: true },
      { id: "tone", q: "Tone", label: "Tone", type: "chips", ref: "tones", one: true },
      { id: "message", q: "What is the game really about, underneath?", label: "Theme & message", ex: "Belonging: your small part matters to the whole song.", type: "long" },
      { id: "refs", q: "References for inspiration, and what you take from each", label: "References", why: "Borrow feelings and lessons, not the look or content of another game.", ex: "School carol videos: the real stage layout and audience.", type: "list" }
    ]
  },
  {
    id: "core", num: 5, phase: 1, title: "Core design",
    intro: "This is the heart of the game: what the player does over and over. Start from verbs, build the loop, define the rules, then design MDA backwards and lock 3 pillars.",
    qs: [
      { id: "verbs", q: "Core verbs: the simple actions the player does most", label: "Core verbs", why: "Verbs are the foundation of every mechanic.", ex: "Tap, hold, listen.", type: "list", must: true, one: true },
      { id: "modifiers", q: "Verb modifiers: variations that add depth", label: "Verb modifiers", ex: "Tap → double tap; hold → long hold across a bar.", type: "list" },
      { id: "mechanics", q: "Mechanics: verb + rule", label: "Mechanics", ex: "A blue light appears on the beat: tap it in time to score.", type: "list", must: true },
      { id: "loop30", q: "Core loop (seconds): what do you do again and again?", label: "Core loop", ex: "See light → tap/hold on the beat → hear the note → feedback.", type: "long", must: true, one: true },
      { id: "loop5", q: "Mid loop (minutes): what do the core loops build towards?", label: "Mid loop", ex: "Play a segment → get ranked → next segment.", type: "long" },
      { id: "loopsession", q: "Long loop (session or whole game): why come back?", label: "Long loop", ex: "Hear your final song, then try to beat your ranks.", type: "long" },
      { id: "goal", q: "Main goal: what is the player trying to achieve?", label: "Goal", ex: "Give the best flute performance of the night.", type: "long", must: true, one: true },
      { id: "subgoals", q: "Sub-goals on the way", label: "Sub-goals", type: "list" },
      { id: "players", q: "Number of players and how they relate", label: "Players", ex: "Single player, performing for an audience.", type: "text" },
      { id: "procedures", q: "Procedures: how it starts, what you repeat, special actions, how it ends", label: "Procedures", type: "long" },
      { id: "rules_op", q: "Operational rules: what is the player told?", label: "Operational rules", type: "long" },
      { id: "rules_con", q: "Constitutive rules: the hidden logic (scoring maths, AI, physics, win conditions)", label: "Constitutive rules", type: "long" },
      { id: "rules_imp", q: "Implied rules: unwritten etiquette or cultural expectations", label: "Implied rules", type: "long" },
      { id: "resources", q: "Resources: what's valuable or scarce?", label: "Resources", type: "long" },
      { id: "conflict", q: "Conflict: what stands between the player and the goal?", label: "Conflict", type: "long" },
      { id: "boundaries", q: "Boundaries: where does the game stop (space, time, screen)?", label: "Boundaries", type: "long" },
      { id: "outcome", q: "Outcome: how do you win, lose, finish or get ranked?", label: "Outcome", type: "long", must: true },
      { id: "aesthetics", q: "MDA step 1 – Aesthetics: what should the player feel?", label: "MDA aesthetics", why: "Players experience aesthetics first, so start here.", type: "chips", ref: "aesthetics" },
      { id: "dynamics", q: "MDA step 2 – Dynamics: what behaviour creates that feeling?", label: "MDA dynamics", type: "chips", ref: "dynamics" },
      { id: "mechfam", q: "MDA step 3 – Mechanics: which families create those dynamics?", label: "MDA mechanics", type: "chips", ref: "mechanics" },
      { id: "pillars", q: "Three design pillars", label: "Design pillars", why: "Pillars are your filter: every feature must serve at least one. Make them specific to this game, not generic. See ‘Design values’ in the library for inspiration.", ex: "Play on the beat · Feel the stage · Every note counts", type: "list", must: true, one: true },
      { id: "mech_pillar", q: "Which pillar does each mechanic serve?", label: "Mechanics ↔ pillars", ex: "Ranked segments → Every note counts", type: "list" },
      { id: "cutlist", q: "Cut list: ideas that serve no pillar (park them here)", label: "Cut list", type: "list" }
    ]
  },
  {
    id: "experience", num: 6, phase: 1, title: "Player experience",
    intro: "How does it feel to play, moment to moment and over the whole session? Challenge, feedback, difficulty, failure and the first minute.",
    qs: [
      { id: "challenges", q: "Types of challenge", label: "Challenges", type: "chips", ref: "challenges" },
      { id: "ssc_skill", q: "How much does skill matter? (0–5)", label: "Skill", type: "scale" },
      { id: "ssc_strategy", q: "How much does strategy matter? (0–5)", label: "Strategy", type: "scale" },
      { id: "ssc_chance", q: "How much does chance matter? (0–5)", label: "Chance", type: "scale" },
      { id: "uncertainty", q: "Where does uncertainty come from?", label: "Uncertainty", why: "Without uncertainty, there's no game: the result has to be in doubt.", ex: "Which hole lights up next is random.", type: "long" },
      { id: "onboarding", q: "Onboarding: what happens in the first 60 seconds?", label: "Onboarding", why: "Start simple, then accelerate. Teach by doing, not by text.", type: "long", must: true },
      { id: "curve", q: "Difficulty / interest curve: describe the beats", label: "Difficulty curve", why: "Hook → rise → rest → rise → climax → resolution.", type: "long", must: true },
      { id: "feedback", q: "Feedback: how does the game instantly say right, wrong, great?", label: "Feedback", type: "long", must: true },
      { id: "juice", q: "Juice you'll use", label: "Juice", type: "chips", ref: "juice" },
      { id: "rewards", q: "Rewards: what does the player earn?", label: "Rewards", type: "long" },
      { id: "failstate", q: "Fail state and retry: what happens when the player messes up?", label: "Fail state & retry", why: "Failure should teach, and retrying should be fast.", type: "long", must: true, one: true },
      { id: "decisions", q: "Kinds of decisions the player makes", label: "Decisions", type: "chips", ref: "decisions" },
      { id: "emotions", q: "Emotions you want to trigger", label: "Emotions", type: "chips", ref: "emotions" },
      { id: "emotionmap", q: "Emotion map: beat → feeling", label: "Emotion map", ex: "Curtain opens → nerves; first perfect streak → confidence; final song → pride.", type: "list" },
      { id: "rhetoric", q: "Procedural rhetoric: ‘By making the player ___, the game shows that ___.’", label: "What the rules say", type: "long" }
    ]
  },
  {
    id: "world", num: 7, phase: 1, title: "World & presentation",
    intro: "Where it happens, who's there, and how it looks, sounds and reads. Make every choice support the pillars and the tone.",
    qs: [
      { id: "setting", q: "Setting: where and when does it take place?", label: "Setting", type: "long", must: true, one: true },
      { id: "contexts", q: "Which contexts matter most?", label: "Contexts", type: "chips", ref: "contexts" },
      { id: "characters", q: "Characters: who is the player, who else is there?", label: "Characters", type: "long" },
      { id: "story", q: "Story or situation: what's happening, and why now?", label: "Story", type: "long" },
      { id: "camera", q: "Point of view / camera", label: "Camera", type: "chips", ref: "pov" },
      { id: "art", q: "Art direction: style, colours, references, what to avoid", label: "Art direction", type: "long", must: true, one: true },
      { id: "audio", q: "Audio direction: music, sound effects, voice", label: "Audio direction", why: "Sound is half the feel, and it's the core of any music game.", type: "long", must: true, one: true },
      { id: "ui", q: "UI / HUD: what's on screen during play, and what isn't?", label: "UI & HUD", type: "long" },
      { id: "access", q: "Accessibility: colour-blindness, text size, hearing, one-handed play", label: "Accessibility", ex: "Shapes as well as colours for TAP vs HOLD.", type: "long" }
    ]
  },
  {
    id: "scope", num: 8, phase: 2, title: "Scope",
    intro: "Decide what you'll actually build. The MVP is the smallest version that's playable and fun. MoSCoW keeps everything else in its place.",
    qs: [
      { id: "mvp", q: "MVP in one or two sentences", label: "MVP", type: "long", must: true, one: true },
      { id: "greybox", q: "Would the MVP be fun with grey boxes and placeholder sound?", label: "Grey-box test", why: "If not, the core needs work before art.", type: "select", options: ["Yes", "Not sure yet", "No"] },
      { id: "must", q: "MUST have", label: "Must have", type: "list", must: true },
      { id: "should", q: "SHOULD have", label: "Should have", type: "list" },
      { id: "could", q: "COULD have", label: "Could have", type: "list" },
      { id: "wont", q: "WON'T have (this time)", label: "Won't have", type: "list" },
      { id: "assets", q: "Asset list: art, animation, audio, UI", label: "Assets", type: "list" },
      { id: "risks", q: "Risks and unknowns", label: "Risks", type: "list" },
      { id: "milestones", q: "Milestones (with dates)", label: "Milestones", ex: "Grey-box prototype – 8 Dec", type: "list" }
    ]
  },
  {
    id: "test", num: 9, phase: 2, title: "Prototype & playtest",
    intro: "Build to learn. Test the riskiest part first, watch real people play, then loop back to whichever stage needs work.",
    qs: [
      { id: "proto", q: "Prototype plan: what's the cheapest way to test the core loop?", label: "Prototype plan", type: "long", must: true },
      { id: "firstplayable", q: "First playable checklist", label: "First playable", type: "list" },
      { id: "testers", q: "Who will playtest? (aim for 5 people outside the team)", label: "Playtesters", type: "text" },
      { id: "watch", q: "What will you watch for?", label: "What to watch", ex: "Do they find the holes without being told? Where do they hesitate?", type: "list" },
      { id: "tquestions", q: "Questions to ask after playing", label: "Playtest questions", type: "chips", ref: "playtest" },
      { id: "findings", q: "Findings", label: "Findings", type: "list" },
      { id: "changes", q: "Changes, and which stage to revisit", label: "Changes", ex: "Lights too fast for new players → Player experience (difficulty curve).", type: "list" }
    ]
  },
  {
    id: "gdd", num: 10, phase: 3, title: "Your GDD",
    intro: "Your answers, assembled into a game design document. Reminders show what's still empty; they're only reminders, so export whenever you like.",
    tool: "gdd", qs: []
  }
];
