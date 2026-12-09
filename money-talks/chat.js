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
                "because"      giving reasons (because…)
                "comparative"  precise comparisons (far more, nowhere near as…)
                "past simple"  past simple (I decided, we went…)
                "would rather" would rather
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
    "Hi, I'm Clara! Today we're talking about money and the cost of living.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What's your biggest expense each month? Compare it with others.",
      keywords: ["rent|housing", "food", "transport", "expense"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 20,
      hint: "Compare: Rent is by far the biggest expense; food is much cheaper…",
      reactions: ["That's common.", "So true for many people."]
    },
    {
      ask: "Is life more expensive for your generation than for your parents'?",
      keywords: ["cost of living", "parents|generation", "housing|rent"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 20,
      hint: "Try: Housing is considerably more expensive / nowhere near as cheap as…",
      reactions: ["Interesting comparison.", "Many young people agree."]
    },
    {
      ask: "Do you agree that the more you earn, the more you spend? Why?",
      keywords: ["lifestyle inflation", "earn", "spend", "save"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 20,
      hint: "Try: The more you earn, the more you spend, because…",
      reactions: ["So true!", "That's lifestyle inflation!"]
    },
    {
      ask: "Tell me about the last time you splashed out on something.",
      keywords: ["splash out", "cost an arm and a leg", "bargain", "rip off"],
      minKeywords: 1,
      grammar: ["past simple"],
      minWords: 18,
      hint: "Tell me: Last month I splashed out on… and it cost…",
      reactions: ["Worth it?", "Treat yourself!"]
    },
    {
      ask: "How do you make ends meet when money is tight?",
      keywords: ["make ends meet", "tighten my belt|tighten your belt", "budget", "strapped for cash"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: I tighten my belt because… / I make ends meet by…",
      reactions: ["Very sensible.", "Good strategy."]
    },
    {
      ask: "Is a cheap phone every bit as good as an expensive one?",
      keywords: ["every bit as", "nowhere near as", "bargain", "worth"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 20,
      hint: "Try: A cheap phone is every bit as good as… / nowhere near as…",
      reactions: ["Good point!", "I agree."]
    },
    {
      ask: "Would you rather spend on experiences or possessions? Why?",
      keywords: ["experience", "possession|things", "disposable income", "save for a rainy day"],
      minKeywords: 1,
      grammar: ["would rather"],
      minWords: 20,
      hint: "Try: I'd rather spend on… because…",
      reactions: ["Science agrees with you!", "Lovely answer."]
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
  vocab: ["make ends meet", "tighten your belt", "splash out", "live beyond your means", "cost an arm and a leg", "a rip-off", "a bargain", "be strapped for cash", "save for a rainy day", "break the bank", "be in the red", "lifestyle inflation", "disposable income", "the cost of living", "budget"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
