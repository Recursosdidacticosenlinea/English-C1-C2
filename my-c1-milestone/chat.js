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
                "cleft"         cleft sentences (What I need is… / It was… that)
                "comparative"   precise comparisons (far more, nowhere near as…)
                "fronting"      fronting (Strange though it may seem…, Much as…)
                "future c1"     future with nuance (set to, on the verge of…)
                "had inversion" Had I known…, I would have…
                "plan"          a plan (going to / will / trying to)
                "stance"        stance adverbs (arguably, admittedly, ironically…)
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
    "Hi, I'm Clara! Today we're talking about your C1 journey: progress, challenges and plans.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Where were you when you started C1, and how have you changed?",
      keywords: ["progress", "confident|confidence", "c1", "improve"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 20,
      hint: "Compare: My writing is far better… / nowhere near as…",
      reactions: ["What progress!", "Impressive."]
    },
    {
      ask: "Which unit made the biggest difference? Use a cleft: What helped me most was…",
      keywords: ["unit", "register|writing|speaking|grammar", "helped"],
      minKeywords: 1,
      grammar: ["cleft"],
      minWords: 18,
      hint: "Try: What helped me most was the unit on…",
      reactions: ["Great choice.", "Interesting!"]
    },
    {
      ask: "Had you known how hard C1 would be, would you have started?",
      keywords: ["hard|difficult|challenging", "start|started"],
      minKeywords: 1,
      grammar: ["had inversion"],
      minWords: 18,
      hint: "Try: Had I known…, I would still have…",
      reactions: ["Love the determination!", "Great inversion."]
    },
    {
      ask: "Admittedly, what's still your biggest weakness in English?",
      keywords: ["weakness", "improve|improvement", "fluency|accuracy|spontaneity"],
      minKeywords: 1,
      grammar: ["stance"],
      minWords: 18,
      hint: "Try: Admittedly, my biggest weakness is still…",
      reactions: ["Honest!", "Good self-awareness."]
    },
    {
      ask: "Having finished C1, what are you on the verge of doing?",
      keywords: ["c2", "master|degree|job|travel", "plan"],
      minKeywords: 1,
      grammar: ["future c1"],
      minWords: 18,
      hint: "Try: Having finished C1, I'm on the verge of…",
      reactions: ["Exciting!", "Good luck!"]
    },
    {
      ask: "Much as you enjoy English, what do you find exhausting about it?",
      keywords: ["exhausting|tiring", "phrasal verbs|grammar|vocabulary", "practice"],
      minKeywords: 1,
      grammar: ["fronting"],
      minWords: 18,
      hint: "Try: Much as I enjoy it, I find… exhausting.",
      reactions: ["Ha, everyone does!", "So true."]
    },
    {
      ask: "All things considered, what advice would you give a new C1 student?",
      keywords: ["all things considered", "advice", "practise|practice", "every day"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 18,
      hint: "Try: All things considered, I'd tell them to…",
      reactions: ["Wise advice.", "Perfect ending."]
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
  vocab: ["a milestone", "proficiency", "range and accuracy", "flexibility", "spontaneity", "self-awareness", "a plateau", "a breakthrough", "fossilized errors", "fine-tune", "consolidate", "stretch myself", "a steep learning curve", "autonomous learner", "the next step"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
