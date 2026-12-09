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
                "summary" summarizing (In a nutshell, The main point is…)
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
    "Hi, I'm Clara! Today we're talking about summarizing and paraphrasing.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Summarize a film or book you know in two or three sentences.",
      keywords: ["film|book|series", "about|follows", "in a nutshell|in short"],
      minKeywords: 1,
      grammar: ["summary"],
      minWords: 25,
      hint: "Try: In a nutshell, it's about… The central idea is…",
      reactions: ["Concise!", "Great summary."]
    },
    {
      ask: "What's the gist of the last news story you read?",
      keywords: ["gist", "news|article", "main point"],
      minKeywords: 1,
      grammar: ["summary"],
      minWords: 25,
      hint: "Try: The gist of it is that…",
      reactions: ["Clear!", "Good gist."]
    },
    {
      ask: "Paraphrase this: The policy had a significant impact on air quality.",
      keywords: ["policy", "air|pollution", "improve|affect|change"],
      minKeywords: 1,
      grammar: [],
      minWords: 15,
      hint: "Try: The measure considerably improved the air.",
      reactions: ["Nice paraphrase!", "Very natural."]
    },
    {
      ask: "Why is changing a few words not enough to paraphrase?",
      keywords: ["paraphrase", "copy|copying", "understand|meaning", "structure"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: Because real paraphrase starts from understanding…",
      reactions: ["Exactly.", "Spot on."]
    },
    {
      ask: "Report an author's idea using argues, claims or concludes.",
      keywords: ["argues|claims|concludes|suggests", "author|writer|article"],
      minKeywords: 1,
      grammar: ["summary"],
      minWords: 20,
      hint: "Try: The author argues that…",
      reactions: ["Perfect reporting.", "Very academic."]
    },
    {
      ask: "What should you never include in a summary?",
      keywords: ["opinion", "detail|details", "example|examples", "quotation"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: You shouldn't include your opinion because…",
      reactions: ["Exactly right.", "Good rule."]
    },
    {
      ask: "In short, what did you learn in this unit?",
      keywords: ["in short", "summarize|summarise|summary", "paraphrase"],
      minKeywords: 1,
      grammar: ["summary"],
      minWords: 20,
      hint: "Try: In short, I learned that…",
      reactions: ["Lovely summary!", "Well done."]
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
  vocab: ["in a nutshell", "the gist", "the central claim", "a main idea", "supporting detail", "paraphrase", "condense", "an abstract", "an executive summary", "to boil down to", "the bottom line", "verbatim", "plagiarism", "reformulate", "succinct"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
