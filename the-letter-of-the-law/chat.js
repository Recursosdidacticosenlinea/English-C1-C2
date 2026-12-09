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
                "contrast"    contrast linkers (whereas, nevertheless…)
                "opinion"     giving your opinion
                "past simple" past simple (I decided, we went…)
                "plain"       plain rules (you must, you can, you're not allowed to…)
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
    "Hi, I'm Clara! Today we're talking about legal language and explaining rules in plain English.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Have you ever signed a contract without reading it? What happened?",
      keywords: ["contract", "small print", "terms and conditions", "sign|signed"],
      minKeywords: 1,
      grammar: ["past simple"],
      minWords: 25,
      hint: "Tell me: I signed… and later I discovered that…",
      reactions: ["Oh no!", "The small print strikes again."]
    },
    {
      ask: "Explain in plain English: The Tenant shall not keep pets on the premises.",
      keywords: ["pet|pets|animal", "flat|house|home|premises"],
      minKeywords: 1,
      grammar: ["plain"],
      minWords: 12,
      hint: "Try: You can't keep pets in the flat.",
      reactions: ["Clear and simple!", "Perfect."]
    },
    {
      ask: "Explain: The Landlord may enter, provided that 24 hours' notice is given.",
      keywords: ["notice", "day|24 hours|hours", "come in|enter"],
      minKeywords: 1,
      grammar: ["plain"],
      minWords: 15,
      hint: "Try: The landlord can come in, but only if he tells you a day before.",
      reactions: ["Spot on.", "Very clear."]
    },
    {
      ask: "What's the difference between shall and may in a contract?",
      keywords: ["shall", "may", "obligation|must", "permission|allowed"],
      minKeywords: 1,
      grammar: ["contrast"],
      minWords: 20,
      hint: "Explain: Shall means an obligation, whereas may means…",
      reactions: ["Exactly right.", "Perfect."]
    },
    {
      ask: "Should all contracts be written in plain English by law?",
      keywords: ["plain english", "contract", "clear|clarity", "fair|fairness"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 25,
      hint: "Give your view: In my view, they should, because…",
      reactions: ["Well said.", "Strong argument."]
    },
    {
      ask: "Explain one rule of your school or workplace as a lawyer would, then in plain English.",
      keywords: ["shall|must", "rule", "you"],
      minKeywords: 1,
      grammar: ["plain"],
      minWords: 25,
      hint: "Try: Students shall… In plain English: you must…",
      reactions: ["Two registers, nicely done!", "Very good."]
    },
    {
      ask: "Why do you think legal language is so complicated?",
      keywords: ["jargon", "latin|french|history", "precise|precision", "habit"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: Partly because of history and partly because…",
      reactions: ["Interesting.", "Good insight."]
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
  vocab: ["a clause", "a party", "the premises", "liable for", "a breach of contract", "terminate", "binding", "null and void", "terms and conditions", "a deposit", "waive a right", "indemnify", "the small print", "jurisdiction", "in good faith"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
