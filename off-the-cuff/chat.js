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
                "opinion"            giving your opinion
                "rephrase"           rephrasing (or rather, I mean, Let me put it another way…)
                "second conditional" second conditional (If I were…, I would…)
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
    "Hi, I'm Clara! Today we're talking about speaking spontaneously and thinking on your feet.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "If you could have dinner with anyone, living or dead, who would it be?",
      keywords: ["dinner", "talk|ask"],
      minKeywords: 1,
      grammar: ["rephrase"],
      minWords: 25,
      hint: "Buy time first: How shall I put it? I think I'd choose…",
      reactions: ["What a choice!", "Lovely."]
    },
    {
      ask: "What's the most important lesson you've learned from a failure?",
      keywords: ["lesson", "failure|failed|mistake"],
      minKeywords: 1,
      grammar: ["rephrase"],
      minWords: 25,
      hint: "Try: That's a tricky one. What I'm getting at is…",
      reactions: ["Wise words.", "Very honest."]
    },
    {
      ask: "Is technology making us smarter or more stupid?",
      keywords: ["technology", "smarter|stupid|distracted"],
      minKeywords: 1,
      grammar: ["rephrase"],
      minWords: 25,
      hint: "Try: I'd say smarter, or rather, differently clever…",
      reactions: ["Interesting nuance!", "Good point."]
    },
    {
      ask: "Should zoos exist? Answer immediately!",
      keywords: ["zoo|zoos", "animals", "conservation|cruel"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 25,
      hint: "Try: Well, I mean, personally I think…",
      reactions: ["Fluent!", "Good thinking on your feet."]
    },
    {
      ask: "Now expand on that answer.",
      keywords: ["expand|what's more|not only"],
      minKeywords: 1,
      grammar: ["rephrase"],
      minWords: 20,
      hint: "Try: To expand on that,… / What's more,…",
      reactions: ["Well developed.", "Great elaboration."]
    },
    {
      ask: "What would you do if you were invisible for a day?",
      keywords: ["invisible"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 25,
      hint: "Try: If I were invisible, I would…",
      reactions: ["Ha! Interesting.", "Very curious!"]
    },
    {
      ask: "Is it ever acceptable to lie? Answer directly at the end.",
      keywords: ["lie|lying", "acceptable", "to answer your question"],
      minKeywords: 1,
      grammar: ["rephrase"],
      minWords: 25,
      hint: "Try: How shall I put it?… So, to answer your question directly,…",
      reactions: ["Well handled!", "Great strategy."]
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
  vocab: ["off the cuff", "think on your feet", "ad lib", "spontaneous", "improvise", "be put on the spot", "lose your train of thought", "be lost for words", "waffle", "get to the point", "a slip of the tongue", "rephrase", "elaborate", "articulate", "fluent"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
