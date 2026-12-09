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
                "because"       giving reasons (because…)
                "concede"       conceding (Granted…, I accept that…)
                "formal linker" formal linkers (furthermore, consequently…)
                "opinion"       giving your opinion
                "past perfect"  past perfect (had + participle)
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
    "Hi, I'm Clara! Today we're talking about happiness, money and what really makes life good.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What contributes most to your well-being? Give at least two reasons.",
      keywords: ["well being", "life satisfaction", "sense of purpose", "social ties", "fulfilment|fulfillment"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Give reasons: The most important thing is… because… Furthermore,…",
      reactions: ["That's lovely.", "A wise answer."]
    },
    {
      ask: "Can money buy happiness? State your position clearly.",
      keywords: ["money", "material wealth", "happiness|happy", "income"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give a clear position: In my view, money can… up to a point, because…",
      reactions: ["A clear thesis!", "Very balanced."]
    },
    {
      ask: "While it is true that money reduces stress, what does that argument overlook?",
      keywords: ["hedonic adaptation", "comparison", "diminishing return", "relationships|social ties", "adapt"],
      minKeywords: 1,
      grammar: ["concede"],
      minWords: 20,
      hint: "Concede and refute: It's true that…, but this overlooks… / I accept that…, however…",
      reactions: ["Great counter-argument!", "That's exactly the point."]
    },
    {
      ask: "Tell me about something that made you happy at first but you soon got used to.",
      keywords: ["hedonic adaptation", "get used to", "hedonic treadmill", "new|novelty"],
      minKeywords: 1,
      grammar: ["past perfect"],
      minWords: 20,
      hint: "Tell the story: I had wanted it for years, but soon I got used to it…",
      reactions: ["The hedonic treadmill in action!", "We all do that."]
    },
    {
      ask: "Do you practise gratitude or mindfulness? Do you think it works?",
      keywords: ["gratitude", "mindfulness", "contentment", "well being"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your opinion: I believe… / Personally, I find that…",
      reactions: ["Interesting!", "Many people say the same."]
    },
    {
      ask: "Furthermore, consequently, nevertheless: use one formal linker to explain why relationships matter for happiness.",
      keywords: ["social ties", "relationships|friends|family", "flourishing", "loneliness|lonely"],
      minKeywords: 1,
      grammar: ["formal linker"],
      minWords: 20,
      hint: "Use a linker: Furthermore,… / Consequently,… / Nevertheless,…",
      reactions: ["Beautifully linked.", "Very academic!"]
    },
    {
      ask: "On balance, is happiness a choice? Give your conclusion.",
      keywords: ["choice", "on balance", "circumstances", "genes|genetic", "habits"],
      minKeywords: 1,
      grammar: ["concede"],
      minWords: 20,
      hint: "Conclude with balance: On balance,… I accept that… but…",
      reactions: ["A thoughtful conclusion.", "Well argued."]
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
  vocab: ["well-being", "life satisfaction", "flourishing", "hedonic adaptation", "the hedonic treadmill", "a sense of purpose", "social ties", "material wealth", "fulfilment", "contentment", "subjective", "correlate with", "a diminishing return", "gratitude", "mindfulness"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
