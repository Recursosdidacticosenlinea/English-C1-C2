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
                "fronting"   fronting (Strange though it may seem…, Much as…)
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
    "Hi, I'm Clara! Today we're talking about gene editing and ethics.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Should gene editing be allowed to cure diseases?",
      keywords: ["gene editing", "genetic disorder", "cure", "embryo"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 20,
      hint: "Concede: Although there are risks, I think…",
      reactions: ["A careful view.", "Good balance."]
    },
    {
      ask: "What about choosing eye colour or height? Where do you draw the line?",
      keywords: ["designer babies", "draw the line", "slippery slope", "enhancement"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Try: I'd draw the line at… because…",
      reactions: ["Clear line!", "Many agree."]
    },
    {
      ask: "Much as you may admire science, what worries you about it?",
      keywords: ["unintended consequences", "playing god", "eugenics", "consent"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 20,
      hint: "Try: Much as I admire science, I worry about…",
      reactions: ["Fair concern.", "Very nuanced."]
    },
    {
      ask: "Granted, the technology is new. Should there be a moratorium?",
      keywords: ["moratorium", "regulation|regulate", "clinical trial", "ethically questionable"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 20,
      hint: "Try: Granted,… but… / Despite…,…",
      reactions: ["Interesting position.", "Well argued."]
    },
    {
      ask: "Should athletes be allowed to use genetic enhancement?",
      keywords: ["athlete", "enhancement", "fair|unfair", "cheat"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: They shouldn't because…",
      reactions: ["Strong view.", "Good reasoning."]
    },
    {
      ask: "Despite the risks, which medical breakthrough would you like to see?",
      keywords: ["breakthrough", "cure", "cancer|disease|dementia"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 20,
      hint: "Try: Despite the risks, I'd love to see…",
      reactions: ["What a hope!", "Wonderful idea."]
    },
    {
      ask: "Promising as it is, is gene editing ready for humans? Give your conclusion.",
      keywords: ["ready", "embryo", "safe|safety", "debate"],
      minKeywords: 1,
      grammar: ["fronting"],
      minWords: 20,
      hint: "Try: Promising as it is, it's not ready because…",
      reactions: ["Great fronting!", "Clear conclusion."]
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
  vocab: ["gene editing", "DNA", "a genetic disorder", "inherited", "an embryo", "a clinical trial", "unintended consequences", "a slippery slope", "playing God", "designer babies", "eugenics", "consent", "a moratorium", "a breakthrough", "ethically questionable"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
