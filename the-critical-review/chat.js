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
                "cleft"       cleft sentences (What I need is… / It was… that)
                "comparative" precise comparisons (far more, nowhere near as…)
                "concession"  concession (although, despite, albeit, much as…)
                "contrast"    contrast linkers (whereas, nevertheless…)
                "opinion"     giving your opinion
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
    "Hi, I'm Clara! Today we're talking about critical reviews and precise evaluation.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Tell me about a film, book or series you loved recently. What was most striking?",
      keywords: ["striking", "compelling", "thought provoking", "excels"],
      minKeywords: 1,
      grammar: ["cleft"],
      minWords: 25,
      hint: "Try: What struck me most was… / Where it truly excels is…",
      reactions: ["Sounds great!", "I'll add it to my list."]
    },
    {
      ask: "Now something that disappointed you. Where did it fall short?",
      keywords: ["fall short", "uneven", "drag|drags", "contrived|derivative"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: Although it started well, it falls short in…",
      reactions: ["Fair criticism.", "Precise!"]
    },
    {
      ask: "For all its flaws, is there a work you still recommend? Why?",
      keywords: ["for all its", "flaw|flaws", "recommend", "worth"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: For all its flaws, I still recommend it because…",
      reactions: ["Balanced verdict!", "Nice."]
    },
    {
      ask: "Did a sequel or adaptation ever live up to the hype?",
      keywords: ["live up to", "hype", "sequel|adaptation", "original"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 25,
      hint: "Try: It didn't live up to the hype; it was nowhere near as good as…",
      reactions: ["So common!", "Disappointing."]
    },
    {
      ask: "Is it fair for a critic to admit personal tastes? Why?",
      keywords: ["critic", "bias|taste|tastes", "honest|fair", "objective"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 25,
      hint: "Give your view: In my view, critics should… because…",
      reactions: ["Very fair.", "Good reasoning."]
    },
    {
      ask: "Describe the style of a director or author you know, precisely.",
      keywords: ["understated|nuanced|evocative|meticulous", "style", "director|author|writer"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Try: Her style is understated and evocative because…",
      reactions: ["Beautifully put.", "Very precise."]
    },
    {
      ask: "Give me your verdict on the last thing you watched, with a rating.",
      keywords: ["verdict|rating|stars", "recommend|worth", "uneven|brilliant|compelling"],
      minKeywords: 1,
      grammar: ["contrast"],
      minWords: 25,
      hint: "Try: Uneven but frequently brilliant; whereas… I'd give it…",
      reactions: ["A critic's verdict!", "Excellent."]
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
  vocab: ["compelling", "thought-provoking", "a tour de force", "nuanced", "understated", "evocative", "uneven", "derivative", "self-indulgent", "contrived", "heavy-handed", "it drags", "it falls flat", "it falls short of", "it lives up to the hype"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
