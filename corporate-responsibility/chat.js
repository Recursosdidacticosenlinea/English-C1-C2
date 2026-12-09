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
                "because"            giving reasons (because…)
                "number"             numbers and percentages
                "opinion"            giving your opinion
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
    "Hi, I'm Clara! Today we're talking about corporate responsibility and greenwashing.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What should companies be responsible for, apart from making money?",
      keywords: ["stakeholders", "accountability", "supply chain", "carbon footprint", "ethical sourcing"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your view: In my view, companies should be responsible for…",
      reactions: ["Very responsible view.", "Good point."]
    },
    {
      ask: "What is greenwashing? Give an example you've seen.",
      keywords: ["greenwashing", "eco friendly|natural", "claim", "label"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: It's greenwashing because…",
      reactions: ["Good example.", "We see that a lot."]
    },
    {
      ask: "Describe a company project using a long noun phrase, like a three-year community-based programme.",
      keywords: ["programme|program|project|initiative", "year", "community"],
      minKeywords: 1,
      grammar: ["number"],
      minWords: 18,
      hint: "Try: a three-year water conservation programme run by…",
      reactions: ["Nice noun phrase!", "Very report-like."]
    },
    {
      ask: "Who are the people affected by a company's decisions? Use a phrase like the people affected by…",
      keywords: ["affected by", "workers|employees|staff", "community|communities", "stakeholders"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 18,
      hint: "Try: The people affected by the decision are… because…",
      reactions: ["Exactly.", "Good use of post-modification."]
    },
    {
      ask: "Would you boycott a brand for ethical reasons? Which one?",
      keywords: ["boycott", "ethical", "brand", "fair trade"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 20,
      hint: "Try: If a brand…, I would boycott it because…",
      reactions: ["Strong principles!", "I respect that."]
    },
    {
      ask: "How can readers tell if a sustainability report is honest?",
      keywords: ["transparency", "figures|numbers|data", "independent|verified", "watchdog"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: You can tell because there are specific figures…",
      reactions: ["Spot on.", "Very critical thinking."]
    },
    {
      ask: "What's one company you think has a good track record? Why?",
      keywords: ["track record", "code of conduct", "philanthropy", "transparency"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: It has a good track record because…",
      reactions: ["Interesting choice.", "Good example."]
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
  vocab: ["corporate social responsibility", "stakeholders", "shareholders", "greenwashing", "accountability", "transparency", "supply chain", "carbon footprint", "ethical sourcing", "a code of conduct", "a watchdog", "a boycott", "philanthropy", "fair trade", "a track record"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
