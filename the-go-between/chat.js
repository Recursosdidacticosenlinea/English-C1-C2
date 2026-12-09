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
                "both sides"  presenting both sides
                "hypothesis"  hypotheses (Suppose…, What if…, Were we to…)
                "mediation"   mediating (In other words, What she means is…)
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
    "Hi, I'm Clara! Today we're talking about mediation: explaining and simplifying for others.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Have you ever been a go-between for someone? What happened?",
      keywords: ["go between|interpreter|translate", "explain", "family|friend|tourist"],
      minKeywords: 1,
      grammar: ["past simple"],
      minWords: 25,
      hint: "Tell me: Once I helped my… understand…",
      reactions: ["How kind!", "Very useful skill."]
    },
    {
      ask: "Explain to a child what blood pressure is.",
      keywords: ["blood", "heart|body", "basically|in other words"],
      minKeywords: 1,
      grammar: ["mediation"],
      minWords: 20,
      hint: "Try: Basically, it's how hard your heart…",
      reactions: ["Perfectly simple!", "A child would understand."]
    },
    {
      ask: "A doctor says: Your blood pressure is elevated. Explain it to a patient simply.",
      keywords: ["high|a bit high", "blood pressure"],
      minKeywords: 1,
      grammar: ["mediation"],
      minWords: 15,
      hint: "Try: In other words, your blood pressure is a bit high.",
      reactions: ["Clear and kind.", "Great mediation."]
    },
    {
      ask: "Relay a question: your neighbour wants to know if she can drink coffee with her medicine.",
      keywords: ["coffee", "medicine|medication"],
      minKeywords: 1,
      grammar: ["mediation"],
      minWords: 15,
      hint: "Try: She'd like to know whether she can…",
      reactions: ["Perfectly relayed.", "Very clear."]
    },
    {
      ask: "Two friends disagree about where to go on holiday. Summarize both sides neutrally.",
      keywords: ["both", "agree", "beach|mountains|city"],
      minKeywords: 1,
      grammar: ["both sides"],
      minWords: 25,
      hint: "Try: On the one hand, Ana wants… On the other hand, Luis…",
      reactions: ["Very neutral!", "Good mediator."]
    },
    {
      ask: "Suggest a compromise.",
      keywords: ["compromise", "could|would it help"],
      minKeywords: 1,
      grammar: ["hypothesis"],
      minWords: 20,
      hint: "Try: What if we spent… / Would it help if…?",
      reactions: ["Everyone wins!", "Great compromise."]
    },
    {
      ask: "Why should a mediator stay neutral?",
      keywords: ["neutral|impartial", "trust", "opinion|side"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: Because if the mediator takes sides,…",
      reactions: ["Exactly.", "Wise."]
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
  vocab: ["a go-between", "a mediator", "an interpreter", "relay a message", "bridge the gap", "clarify", "simplify", "jargon", "common ground", "a misunderstanding", "impartial", "facilitate", "lost in translation", "get the message across", "read between the lines"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
