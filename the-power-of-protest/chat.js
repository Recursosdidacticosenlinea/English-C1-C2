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
                "because"     giving reasons (because…)
                "formulaic"   formulaic phrases (Be that as it may, Come what may…)
                "opinion"     giving your opinion
                "subjunctive" subjunctive (I recommend that he be…)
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
    "Hi, I'm Clara! Today we're talking about protest, activism and formal demands.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What cause would you protest for? Why?",
      keywords: ["protest", "cause", "rally|march", "petition"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: I would protest for… because…",
      reactions: ["A worthy cause.", "Strong values."]
    },
    {
      ask: "Make a demand to your university or city using the subjunctive.",
      keywords: ["demand", "insist", "essential"],
      minKeywords: 1,
      grammar: ["subjunctive"],
      minWords: 15,
      hint: "Try: We demand that the university freeze fees.",
      reactions: ["Clear demand!", "Very formal."]
    },
    {
      ask: "Is civil disobedience ever justified?",
      keywords: ["civil disobedience", "law", "peaceful|non violent"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your view: In my view, it is justified when…",
      reactions: ["A thoughtful view.", "Interesting."]
    },
    {
      ask: "Why are non-violent movements more successful?",
      keywords: ["non violent|peaceful", "mobilize|mobilise", "grassroots", "crackdown"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: Because they attract more people…",
      reactions: ["Exactly what research shows.", "Spot on."]
    },
    {
      ask: "Be that as it may: respond to someone who says protests are useless.",
      keywords: ["useless", "change", "history"],
      minKeywords: 1,
      grammar: ["formulaic"],
      minWords: 18,
      hint: "Try: Be that as it may, protests have changed…",
      reactions: ["Great comeback!", "Well argued."]
    },
    {
      ask: "Recommend what organizers should do to keep a march peaceful.",
      keywords: ["recommend|essential|vital", "peaceful", "route|police"],
      minKeywords: 1,
      grammar: ["subjunctive"],
      minWords: 15,
      hint: "Try: It is essential that everyone stay on the route.",
      reactions: ["Very responsible.", "Good advice."]
    },
    {
      ask: "Come what may, what would you never stop defending?",
      keywords: ["defend", "right|freedom", "education|environment|equality"],
      minKeywords: 1,
      grammar: ["formulaic"],
      minWords: 15,
      hint: "Try: Come what may, I will defend…",
      reactions: ["Powerful!", "Inspiring."]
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
  vocab: ["a rally", "a march", "a petition", "a boycott", "a strike", "a sit-in", "civil disobedience", "a grassroots movement", "a demonstrator", "a slogan", "mobilize", "a crackdown", "freedom of assembly", "make concessions", "a turning point"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
