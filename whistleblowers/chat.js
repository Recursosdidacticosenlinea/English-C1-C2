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
                "because"            giving reasons (because…)
                "contrast"           contrast linkers (whereas, nevertheless…)
                "distancing"         distancing (is said to…, allegedly…)
                "opinion"            giving your opinion
                "reporting c1"       reporting verbs (allege, concede, deny, dismiss…)
                "second conditional" second conditional (If I were…, I would…)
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
    "Hi, I'm Clara! Today we're talking about whistleblowers and the cost of speaking up.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Would you blow the whistle on your employer? In what situation?",
      keywords: ["blow the whistle", "wrongdoing", "fraud|safety|pollution"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 20,
      hint: "Try: If my company were…, I would blow the whistle because…",
      reactions: ["Very brave.", "A clear principle."]
    },
    {
      ask: "Report a scandal you know about using a verb like allege or claim.",
      keywords: ["allege|claim", "scandal|leak|fraud", "company|official"],
      minKeywords: 1,
      grammar: ["reporting c1"],
      minWords: 18,
      hint: "Try: The employee alleged that… The company denied…",
      reactions: ["Carefully reported.", "Good journalism!"]
    },
    {
      ask: "Why do companies often dismiss whistleblowers as disgruntled?",
      keywords: ["disgruntled employee", "dismiss", "retaliation", "cover up"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: They dismiss them as… because…",
      reactions: ["Sadly true.", "Sharp analysis."]
    },
    {
      ask: "Tell me about a time someone admitted or conceded a mistake.",
      keywords: ["concede|admit|acknowledge", "mistake", "apologize|apologise"],
      minKeywords: 1,
      grammar: ["reporting c1"],
      minWords: 18,
      hint: "Try: My boss conceded that… / admitted making…",
      reactions: ["That takes courage.", "Good example."]
    },
    {
      ask: "Should whistleblowers be protected even if they break confidentiality rules?",
      keywords: ["protect|protection", "confidential", "accountability", "law"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your view: In my view, they should… although…",
      reactions: ["A balanced view.", "Hard question, good answer."]
    },
    {
      ask: "What's the difference between saying he admitted and he claimed?",
      keywords: ["admit", "claim", "guilt|true|doubt"],
      minKeywords: 1,
      grammar: ["contrast"],
      minWords: 18,
      hint: "Explain: Admitted suggests…, whereas claimed suggests…",
      reactions: ["Exactly!", "Very precise."]
    },
    {
      ask: "Is it alleged, reported or proven? Tell me a recent news story using one of these.",
      keywords: ["alleged|reported|proven", "news", "inquiry|investigation"],
      minKeywords: 1,
      grammar: ["distancing"],
      minWords: 18,
      hint: "Try: The minister is alleged to have… / It is reported that…",
      reactions: ["Careful wording!", "Very journalistic."]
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
  vocab: ["a whistleblower", "blow the whistle on", "wrongdoing", "a cover-up", "a leak", "leaked documents", "an allegation", "a disgruntled employee", "retaliation", "confidential", "come forward", "an inquiry", "a regulator", "accountability", "protection laws"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
