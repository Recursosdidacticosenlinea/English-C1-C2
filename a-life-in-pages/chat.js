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
                "literary"    literary style (Little did I know, So great was…, Such was…)
                "participle"  participle clauses (Having…, Walking…)
                "past simple" past simple (I decided, we went…)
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
    "Hi, I'm Clara! Today we're talking about biography and literary narrative style.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Whose life story would you like to write, and why?",
      keywords: ["biography", "life", "inspire|inspiring|admire"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: I'd write about… because…",
      reactions: ["What a lovely choice.", "I'd read that."]
    },
    {
      ask: "Describe their childhood home using inversion: In a small house… lived…",
      keywords: ["house|village|town|street", "lived|stood"],
      minKeywords: 1,
      grammar: ["literary"],
      minWords: 20,
      hint: "Try: At the end of a narrow street stood a small house…",
      reactions: ["Beautiful style!", "Very literary."]
    },
    {
      ask: "Little did they know… What happened that nobody expected?",
      keywords: ["little did", "know"],
      minKeywords: 1,
      grammar: ["literary"],
      minWords: 20,
      hint: "Try: Little did she know that one day she would…",
      reactions: ["Lovely suspense.", "Great inversion."]
    },
    {
      ask: "Describe the turning point of their life.",
      keywords: ["turning point", "decided|decision", "changed"],
      minKeywords: 1,
      grammar: ["past simple"],
      minWords: 25,
      hint: "Tell me: The turning point came when… and everything changed.",
      reactions: ["Dramatic!", "A real turning point."]
    },
    {
      ask: "So great was their… that… Describe one of their qualities.",
      keywords: ["so great", "such was"],
      minKeywords: 1,
      grammar: ["literary"],
      minWords: 20,
      hint: "Try: So great was her courage that… / Such was his talent that…",
      reactions: ["Wonderful!", "Very elegant."]
    },
    {
      ask: "What is their legacy?",
      keywords: ["legacy", "remember|remembered", "influence"],
      minKeywords: 1,
      grammar: ["participle"],
      minWords: 25,
      hint: "Try: Remembered for…, she left a legacy of…",
      reactions: ["Moving.", "Beautiful legacy."]
    },
    {
      ask: "Gone are the days when… Describe how the world has changed since their youth.",
      keywords: ["gone are the days|gone were the days", "now|today"],
      minKeywords: 1,
      grammar: ["literary"],
      minWords: 20,
      hint: "Try: Gone are the days when people…",
      reactions: ["Nostalgic!", "Lovely."]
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
  vocab: ["a biography", "a memoir", "an autobiography", "upbringing", "formative years", "a turning point", "rise to fame", "fall into obscurity", "a legacy", "posthumously", "a recluse", "prolific", "a contemporary of", "in her heyday", "come of age"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
