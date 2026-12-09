/* Chatbot conversation for this unit (Speaking → "Talk with Clara").
   You can edit everything here without touching the program:

   bot        name, initials for the avatar, and voice ("m" = man, "f" = woman)
   hello      what the bot says at the start (one bubble per line)
   questions  6–8 questions, in order. Each question has:
     ask        the question (shown and read aloud)
     keywords   unit words or expressions that count. Write the base form:
                "come up with" also accepts "came up with", "coming up with"…
                Write alternatives with |  →  "spoilt for choice|spoiled for choice"
                ("someone" accepts any person; "my" accepts my, your, his, her, our, their)
     minKeywords  how many keywords the answer needs (0 = none required)
     grammar    structures the answer must use ([] = none). The ones in this unit:
                "because"    giving reasons (because…)
                "concession" concession (although, despite, albeit, much as…)
                "passive"    the passive
                "plan"       a plan (going to / will / trying to)
                (the full list is in assets/unit.js, CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end */

window.CHAT = {
  bot: { name: "Clara", initials: "C", voice: "f" },
  hello: [
    "Hi, I'm Clara! Today we're talking about headline language: compression, ambiguity and puns.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Where do you usually read the news, and what makes you click on a headline?",
      keywords: ["headline", "click|clickbait", "news", "pun"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: I click when… because…",
      reactions: ["Same here!", "Good point."]
    },
    {
      ask: "What does MINISTER TO QUIT mean? Explain the grammar.",
      keywords: ["going to|will", "resign|quit", "infinitive|future"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: It means the minister is going to resign, because the infinitive…",
      reactions: ["Exactly!", "Perfect explanation."]
    },
    {
      ask: "Turn this headline into a full sentence: POLICE PROBE SCHOOL BLAZE.",
      keywords: ["police", "investigat", "fire"],
      minKeywords: 1,
      grammar: ["passive"],
      minWords: 10,
      hint: "Try: The police are investigating a fire that was started at…",
      reactions: ["Spot on.", "Clear expansion."]
    },
    {
      ask: "Invent a headline about your city with a headline word: axe, probe, vow, bid or slam.",
      keywords: ["axe|probe|vow|bid|slam|clash|curb|hike|row|boost"],
      minKeywords: 1,
      grammar: [],
      minWords: 5,
      hint: "Try: Mayor vows to curb traffic",
      reactions: ["I'd read that!", "Very newspaper-like."]
    },
    {
      ask: "Now explain your headline as a radio presenter would.",
      keywords: ["has announced|has promised|has said|is going to", "mayor|government|police|council"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 25,
      hint: "Try: The mayor has promised to… / is going to…",
      reactions: ["Very professional.", "Great presenting!"]
    },
    {
      ask: "Why can headlines be ambiguous? Give an example.",
      keywords: ["ambiguous|ambiguity", "crash blossom", "noun|verb", "two ways|two meanings"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: Because words like plans can be nouns or verbs…",
      reactions: ["Exactly.", "Great example."]
    },
    {
      ask: "Do puns belong in serious news? Give your opinion.",
      keywords: ["pun", "serious", "tabloid", "memorable"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: Although puns are memorable, in serious news…",
      reactions: ["Balanced view.", "Good argument."]
    }
  ],
  reactions: [
    "Interesting!",
    "That's a great example.",
    "I see. Thanks for explaining that so clearly.",
    "Nice! You developed that really well.",
    "That makes a lot of sense.",
    "Good answer!",
    "Oh, I hadn't thought of it that way.",
    "Fair enough!"
  ],
  vocab: ["bid", "slam", "probe", "axe", "clash", "vow", "quit", "row", "back", "curb", "hike", "blaze", "spark", "oust", "boost"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
