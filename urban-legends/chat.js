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
                "distancing" distancing (is said to…, allegedly…)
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
    "Hi, I'm Clara! Today we're talking about legends, rumours and keeping our distance from claims.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Tell me an urban legend or ghost story from your town.",
      keywords: ["legend|ghost|myth", "haunted", "friend of a friend"],
      minKeywords: 1,
      grammar: ["distancing"],
      minWords: 20,
      hint: "Use distancing: A woman is said to have… / Apparently,…",
      reactions: ["Spooky!", "Great story."]
    },
    {
      ask: "Why do people keep telling these stories?",
      keywords: ["anxiety|fear", "folklore", "entertain", "spread"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: People tell them because…",
      reactions: ["Interesting theory.", "Good point."]
    },
    {
      ask: "Tell me a rumour you heard recently, without saying it's true.",
      keywords: ["rumour|rumor", "allegedly|reportedly|supposedly", "hearsay"],
      minKeywords: 1,
      grammar: ["distancing"],
      minWords: 18,
      hint: "Try: Reportedly,… / There are said to be…",
      reactions: ["Careful wording!", "Very journalistic."]
    },
    {
      ask: "How do you check if a viral story is true?",
      keywords: ["debunk", "source", "evidence", "go viral"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: I check the source because…",
      reactions: ["Smart habit.", "Very responsible."]
    },
    {
      ask: "Are you gullible or do you take things with a pinch of salt?",
      keywords: ["take with a pinch of salt|pinch of salt", "gullible", "far fetched"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 18,
      hint: "Try: Personally, I take most stories with a pinch of salt because…",
      reactions: ["Wise!", "Healthy scepticism."]
    },
    {
      ask: "Describe a famous legend from your country using is believed to or there is thought to be.",
      keywords: ["believed|thought", "legend", "treasure|tunnel|ghost"],
      minKeywords: 1,
      grammar: ["distancing"],
      minWords: 18,
      hint: "Try: There are thought to be tunnels under… / She is believed to…",
      reactions: ["Fascinating!", "I'd love to see them."]
    },
    {
      ask: "Do you believe any legend could be partly true? Which one?",
      keywords: ["evidence", "partly true", "historians|history"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 20,
      hint: "Try: Although it seems far-fetched, there might be…",
      reactions: ["Who knows!", "Open mind!"]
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
  vocab: ["an urban legend", "a rumour", "a hoax", "a myth", "folklore", "a friend of a friend", "go viral", "debunk", "far-fetched", "spine-chilling", "eerie", "gullible", "take with a pinch of salt", "hearsay", "unfounded"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
