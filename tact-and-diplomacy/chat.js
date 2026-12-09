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
                "hedge"             softening language (I'd say, a bit, perhaps…)
                "negative question" negative questions (Didn't you…?)
                "opinion"           giving your opinion
                "past continuous"   past continuous (was …-ing)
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
    "Hi, I'm Clara! Today we're talking about tact, diplomacy and giving difficult messages kindly.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "A friend asks what you think of their new haircut, and you don't like it. What do you say?",
      keywords: ["not exactly", "a bit", "suit", "different"],
      minKeywords: 1,
      grammar: ["hedge"],
      minWords: 15,
      hint: "Soften it: It's a bit different from usual… / I'm not sure it suits you as much as…",
      reactions: ["Very diplomatic!", "Kind but honest."]
    },
    {
      ask: "Your boss asks you to work this Saturday, but you can't. Refuse politely.",
      keywords: ["afraid", "I'd love to", "family|plans", "unable|can't make it"],
      minKeywords: 1,
      grammar: ["hedge"],
      minWords: 18,
      hint: "Try: I'd love to help, but I'm afraid… / I'm not sure I'll be able to…",
      reactions: ["Perfectly polite.", "Very tactful."]
    },
    {
      ask: "Ask your teacher for an extension on a deadline, tactfully.",
      keywords: ["wondering", "extension|more time", "deadline", "possible"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 15,
      hint: "Use distancing: I was wondering if I could…",
      reactions: ["Very polite!", "Nicely done."]
    },
    {
      ask: "A colleague's report has several mistakes. Suggest changes using a negative question.",
      keywords: ["mistake|error", "report", "check", "clearer"],
      minKeywords: 1,
      grammar: ["negative question"],
      minWords: 15,
      hint: "Try: Wouldn't it be clearer to…? / Don't you think we should…?",
      reactions: ["Great suggestion.", "Very constructive."]
    },
    {
      ask: "Is it better to be blunt or diplomatic at work? Why?",
      keywords: ["blunt", "diplomatic", "tactful|tactless", "honest", "constructive criticism"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your view: Personally, I think it's better to be… because…",
      reactions: ["Good point.", "A balanced view."]
    },
    {
      ask: "Tell me about a time someone put their foot in it.",
      keywords: ["put my foot in it|put their foot in it|put his foot in it|put her foot in it", "embarrass|embarrassing", "awkward", "save face"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 20,
      hint: "Tell the story: We were having dinner when…",
      reactions: ["Oh no!", "How awkward!"]
    },
    {
      ask: "Give me a piece of constructive criticism about a film or app you know, softly.",
      keywords: ["constructive criticism", "could be even better", "might", "slightly|a little"],
      minKeywords: 1,
      grammar: ["hedge"],
      minWords: 18,
      hint: "Soften: It could be even better if… / It might be worth…",
      reactions: ["Very constructive.", "Nicely softened."]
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
  vocab: ["tactful", "tactless", "diplomatic", "blunt", "to the point", "beat around the bush", "sugar-coat", "constructive criticism", "tread carefully", "a sensitive issue", "save face", "put your foot in it", "come across as rude", "soften the blow", "read between the lines"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
