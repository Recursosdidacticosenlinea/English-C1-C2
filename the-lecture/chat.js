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
                "formal"      formal language (I would be grateful if…)
                "past simple" past simple (I decided, we went…)
                "signposting" signposting (Let me be clear, The point is, Turning to…)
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
    "Hi, I'm Clara! Today we're talking about lectures, signposting and taking notes.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What do you find most difficult about lectures in English?",
      keywords: ["accent|speed|fast", "vocabulary|jargon", "notes|note taking", "digression"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: The hardest part is… because…",
      reactions: ["Very common.", "Totally understandable."]
    },
    {
      ask: "How do you take notes? Do you use symbols?",
      keywords: ["symbol|symbols|arrow", "abbreviation", "key point", "structure"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: I use arrows for causes because…",
      reactions: ["Smart!", "Efficient."]
    },
    {
      ask: "Imagine you're giving a lecture. Introduce your topic and outline it.",
      keywords: ["today", "three parts|first", "look at"],
      minKeywords: 1,
      grammar: ["signposting"],
      minWords: 20,
      hint: "Try: Today I'd like to look at… First,… then,… and finally,…",
      reactions: ["Clear structure!", "Great lecturer."]
    },
    {
      ask: "Now emphasize the key point.",
      keywords: ["key point|crucial point|take away"],
      minKeywords: 1,
      grammar: ["signposting"],
      minWords: 15,
      hint: "Try: The crucial point here is that…",
      reactions: ["Got it!", "Very clear."]
    },
    {
      ask: "Make a short digression, then return to your topic.",
      keywords: ["digress", "incidentally|as an aside", "back to"],
      minKeywords: 1,
      grammar: ["signposting"],
      minWords: 20,
      hint: "Try: Let me digress for a moment… But I digress.",
      reactions: ["Ha, very natural!", "Perfect."]
    },
    {
      ask: "Ask the lecturer a polite academic question.",
      keywords: ["elaborate|reconcile|clarify", "could you", "point"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 12,
      hint: "Try: Could you elaborate on the second point?",
      reactions: ["Excellent question.", "Very academic."]
    },
    {
      ask: "What was the most interesting lecture or talk you've ever heard?",
      keywords: ["lecture|talk", "speaker|lecturer|professor", "interesting|fascinating"],
      minKeywords: 1,
      grammar: ["past simple"],
      minWords: 25,
      hint: "Tell me: I once heard a talk about… and what struck me was…",
      reactions: ["Fascinating!", "Lucky you."]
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
  vocab: ["a lecture", "a seminar", "a handout", "a digression", "an aside", "a key point", "a case study", "a framework", "a premise", "the literature", "elaborate on", "reconcile", "a caveat", "a takeaway", "jot down"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
