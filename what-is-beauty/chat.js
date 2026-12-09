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
                "generalize" generalizing and qualifying (by and large, to some extent…)
                "opinion"    giving your opinion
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
    "Hi, I'm Clara! Today we're talking about beauty and art.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What do you find beautiful that other people might not?",
      keywords: ["beautiful|beauty", "ugly|imperfect|ruin", "eye of the beholder"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: I find… beautiful because…",
      reactions: ["What a lovely idea.", "Very poetic."]
    },
    {
      ask: "Is beauty in the eye of the beholder? Use by and large or to some extent.",
      keywords: ["eye of the beholder", "subjective", "objective", "universal"],
      minKeywords: 1,
      grammar: ["generalize"],
      minWords: 25,
      hint: "Try: To some extent, yes, but by and large people…",
      reactions: ["Nuanced!", "Very philosophical."]
    },
    {
      ask: "Can something ugly be art? Give an example.",
      keywords: ["ugly", "art", "disturbing|powerful", "example"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: Although it's disturbing, Goya's… is art because…",
      reactions: ["Strong example.", "Good argument."]
    },
    {
      ask: "What's an example of kitsch for you?",
      keywords: ["kitsch", "taste", "an acquired taste"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Try: Personally, I think… is kitsch because…",
      reactions: ["Ha!", "Fair enough."]
    },
    {
      ask: "Do people across cultures share any ideas of beauty?",
      keywords: ["symmetry", "culture|cultures", "share|shared", "nature|water"],
      minKeywords: 1,
      grammar: ["generalize"],
      minWords: 25,
      hint: "Try: Broadly speaking, people tend to prefer…",
      reactions: ["Exactly what research shows.", "Interesting."]
    },
    {
      ask: "Strictly speaking, is a photograph art?",
      keywords: ["photograph|photography", "art", "skill|intention"],
      minKeywords: 1,
      grammar: ["generalize"],
      minWords: 25,
      hint: "Try: Strictly speaking,… but in essence…",
      reactions: ["Very precise.", "Lovely distinction."]
    },
    {
      ask: "On the whole, does beauty matter in everyday life?",
      keywords: ["everyday", "matter", "wellbeing|well being|mood"],
      minKeywords: 1,
      grammar: ["generalize"],
      minWords: 25,
      hint: "Try: On the whole, I'd say it does, because…",
      reactions: ["Beautiful conclusion.", "I agree."]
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
  vocab: ["aesthetics", "subjective", "objective", "universal", "symmetry", "harmony", "proportion", "the sublime", "kitsch", "in the eye of the beholder", "an acquired taste", "evoke", "transcend", "imperfection", "a standard of taste"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
