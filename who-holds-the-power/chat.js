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
                "concession"     concession (although, despite, albeit, much as…)
                "nominal clause" nominal clauses (the fact that, whether, the extent to which…)
                "opinion"        giving your opinion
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
    "Hi, I'm Clara! Today we're talking about power and who really holds it.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Who really holds power in your country?",
      keywords: ["power", "government|president|congress", "companies|corporations", "citizens|media"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 25,
      hint: "Give your view: In my view, the real power lies with… because…",
      reactions: ["Interesting view.", "Bold claim!"]
    },
    {
      ask: "Use the fact that to explain why trust in politicians is low.",
      keywords: ["the fact that", "trust", "politicians|government", "corruption|accountability"],
      minKeywords: 1,
      grammar: ["nominal clause"],
      minWords: 25,
      hint: "Try: The fact that… explains why…",
      reactions: ["Sharp analysis.", "Well argued."]
    },
    {
      ask: "Whoever controls the data controls the world. Do you agree?",
      keywords: ["data", "control", "tech|technology|platforms"],
      minKeywords: 1,
      grammar: ["nominal clause"],
      minWords: 25,
      hint: "Try: Whoever controls… / What worries me is…",
      reactions: ["Very thoughtful.", "A real concern."]
    },
    {
      ask: "To what extent can ordinary citizens change things?",
      keywords: ["extent", "citizens|people", "vote|protest|online"],
      minKeywords: 1,
      grammar: ["nominal clause"],
      minWords: 25,
      hint: "Try: The extent to which citizens can… depends on whether…",
      reactions: ["Nuanced!", "Good answer."]
    },
    {
      ask: "Is social media a neutral platform or a political actor?",
      keywords: ["neutral", "platform", "political", "algorithm"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: Although it claims to be neutral, it…",
      reactions: ["Strong argument.", "Very true."]
    },
    {
      ask: "Why does accountability matter more than who holds power?",
      keywords: ["accountability", "hold to account", "courts|journalists|voters", "abuse"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: Because power without accountability tends to…",
      reactions: ["Exactly the point.", "Well put."]
    },
    {
      ask: "Whether things will improve remains to be seen. What's your prediction?",
      keywords: ["improve", "future", "remains to be seen"],
      minKeywords: 1,
      grammar: ["nominal clause"],
      minWords: 25,
      hint: "Try: Whether things improve depends on…",
      reactions: ["Hopeful!", "Good prediction."]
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
  vocab: ["sovereignty", "legitimacy", "checks and balances", "the separation of powers", "accountability", "lobbying", "soft power", "hard power", "grassroots", "the establishment", "a power vacuum", "concentration of power", "wield influence", "hold to account", "erode trust"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
