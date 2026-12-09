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
                "because" giving reasons (because…)
                "opinion" giving your opinion
                "plan"    a plan (going to / will / trying to)
                "stance"  stance adverbs (arguably, admittedly, ironically…)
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
    "Hi, I'm Clara! Today we're talking about comfort zones, challenges and personal growth.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What would take you out of your comfort zone? Why does it feel so difficult?",
      keywords: ["comfort zone", "daunting", "out of my depth", "fear of failure", "challenge"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain why: It feels daunting because…",
      reactions: ["I understand completely.", "That's very honest."]
    },
    {
      ask: "Tell me about a time you took the plunge and did something scary. Admittedly, was it worth it?",
      keywords: ["take the plunge", "rewarding", "steep learning curve", "rise to the challenge", "comfort zone"],
      minKeywords: 1,
      grammar: ["stance"],
      minWords: 20,
      hint: "Use a stance adverb: Admittedly, it was scary, but… / Undeniably, it was rewarding…",
      reactions: ["What a brave decision!", "Sounds like a real adventure."]
    },
    {
      ask: "Ironically, pushing yourself too hard can make you more cautious. Have you ever experienced that?",
      keywords: ["panic", "stretch zone|stretch", "burn out|burnout|exhausted", "comfort zone", "push myself"],
      minKeywords: 1,
      grammar: ["stance"],
      minWords: 20,
      hint: "Comment with an adverb: Ironically,… / Understandably,…",
      reactions: ["That's a great example of the paradox.", "So true!"]
    },
    {
      ask: "Should schools push students out of their comfort zones? Give your view.",
      keywords: ["comfort zone", "challenge", "resilience", "growth mindset", "stretch goal"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your opinion: Personally, I think… / Arguably,…",
      reactions: ["Interesting view.", "Good argument."]
    },
    {
      ask: "Some people say comfort is just laziness. Do you agree? Use admittedly or arguably.",
      keywords: ["laziness|lazy", "complacent", "routine", "rest|recover", "comfort zone"],
      minKeywords: 1,
      grammar: ["stance"],
      minWords: 20,
      hint: "Try: Admittedly, some people become complacent, but… / Arguably,…",
      reactions: ["A balanced answer!", "Nice nuance."]
    },
    {
      ask: "Financially and emotionally, what's the biggest risk you could take right now?",
      keywords: ["risk", "leap of faith", "take the plunge", "fear of failure", "daunting"],
      minKeywords: 1,
      grammar: ["stance"],
      minWords: 20,
      hint: "Use viewpoint adverbs: Financially, it would be… ; emotionally, it would be…",
      reactions: ["That's a big leap!", "Good luck if you do it!"]
    },
    {
      ask: "What small step, a baby step, could you take this month to grow?",
      keywords: ["baby steps|baby step", "stretch goal", "growth mindset", "comfort zone", "push myself"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 20,
      hint: "Tell me your plan: I'm going to… / I'll try to…",
      reactions: ["That's a realistic plan!", "Small steps add up."]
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
  vocab: ["step out of your comfort zone", "push yourself", "a leap of faith", "take the plunge", "out of your depth", "rise to the challenge", "a steep learning curve", "daunting", "rewarding", "complacent", "resilience", "fear of failure", "a stretch goal", "baby steps", "growth mindset"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
