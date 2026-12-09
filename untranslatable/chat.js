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
                "because"        giving reasons (because…)
                "comparative"    precise comparisons (far more, nowhere near as…)
                "concession"     concession (although, despite, albeit, much as…)
                "nominal clause" nominal clauses (the fact that, whether, the extent to which…)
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
    "Hi, I'm Clara! Today we're talking about untranslatable words, language and identity.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Tell me a word from your language with no direct equivalent in English.",
      keywords: ["no direct equivalent|no equivalent", "means|refers to", "translate"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Try: Sobremesa refers to… There's no direct equivalent because…",
      reactions: ["What a lovely word!", "I want that word in English."]
    },
    {
      ask: "When do people use it? Give an example.",
      keywords: ["use it|used", "context", "example"],
      minKeywords: 1,
      grammar: [],
      minWords: 25,
      hint: "Try: You'd use it when… For example,…",
      reactions: ["Great example.", "So clear."]
    },
    {
      ask: "What does that word reveal about your culture?",
      keywords: ["culture|cultural", "value|values", "rooted"],
      minKeywords: 1,
      grammar: ["nominal clause"],
      minWords: 25,
      hint: "Try: What it reveals is that we value…",
      reactions: ["Beautiful insight.", "Very true."]
    },
    {
      ask: "Which English loanword from another language do you like most?",
      keywords: ["schadenfreude|deja vu|zeitgeist|wanderlust|angst|faux pas|nostalgia|serendipity"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Try: I love wanderlust because…",
      reactions: ["Great choice!", "Lovely word."]
    },
    {
      ask: "Do you feel like a different person when you speak English?",
      keywords: ["different person", "identity", "bilingual", "confident|formal|emotional"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 25,
      hint: "Compare: In English I'm far more… whereas in Spanish…",
      reactions: ["Fascinating!", "Many bilinguals say that."]
    },
    {
      ask: "Do you code-switch? When and why?",
      keywords: ["code switch|code switching", "spanish|english", "switch"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Try: I code-switch when… because…",
      reactions: ["Very natural.", "Interesting!"]
    },
    {
      ask: "Does the language you speak change how you think?",
      keywords: ["think|thought", "language", "notice", "linguistic"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: Although a word doesn't create a feeling, it…",
      reactions: ["Very nuanced.", "That's what research suggests."]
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
  vocab: ["schadenfreude", "déjà vu", "zeitgeist", "wanderlust", "angst", "faux pas", "a raison d'être", "carte blanche", "nostalgia", "serendipity", "ambivalence", "a loanword", "a mother tongue", "code-switching", "lost in translation"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
