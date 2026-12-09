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
                "cleft"          cleft sentences (What I need is… / It was… that)
                "cond inversion" conditional inversion (Had I known…, Should you…, Were I…)
                "generalize"     generalizing and qualifying (by and large, to some extent…)
                "literary"       literary style (Little did I know, So great was…, Such was…)
                "modal c2"       fine modality (be to, needn't have, might as well…)
                "summary"        summarizing (In a nutshell, The main point is…)
                "understatement" understatement (not bad, hardly ideal, a bit of a…)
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
    "Hi, I'm Clara! Today we're talking about your C2 journey: mastery, challenges and the future.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Little did you know when you started... What surprised you most about C2?",
      keywords: ["surprise|surprised", "c2"],
      minKeywords: 1,
      grammar: ["literary"],
      minWords: 25,
      hint: "Try: Little did I know that…",
      reactions: ["What a surprise!", "Great inversion."]
    },
    {
      ask: "Which unit changed the way you use English? Why?",
      keywords: ["unit", "changed", "connotation|implicature|register|summary|mediation"],
      minKeywords: 1,
      grammar: ["cleft"],
      minWords: 25,
      hint: "Try: What changed most was… / It was the unit on… that…",
      reactions: ["Wonderful.", "Great choice."]
    },
    {
      ask: "Strictly speaking, can anyone fully master a foreign language?",
      keywords: ["master|mastery", "native", "perfect|perfection"],
      minKeywords: 1,
      grammar: ["generalize"],
      minWords: 25,
      hint: "Try: Strictly speaking, no, but in a sense…",
      reactions: ["Very philosophical.", "Beautiful answer."]
    },
    {
      ask: "Were you to start again, what would you do differently?",
      keywords: ["differently", "read|practise|practice|speak"],
      minKeywords: 1,
      grammar: ["cond inversion"],
      minWords: 25,
      hint: "Try: Were I to start again, I would…",
      reactions: ["Wise reflection.", "Good inversion."]
    },
    {
      ask: "What's still challenging? Use understatement.",
      keywords: ["challenging|difficult", "humour|idioms|phrasal verbs|accent"],
      minKeywords: 1,
      grammar: ["understatement"],
      minWords: 20,
      hint: "Try: Humour is still, to put it mildly, a bit of a challenge.",
      reactions: ["Ha, honest!", "Nice understatement."]
    },
    {
      ask: "How will you use English in the future? What are you to do next?",
      keywords: ["future", "plan|master|job|travel", "english"],
      minKeywords: 1,
      grammar: ["modal c2"],
      minWords: 25,
      hint: "Try: I'm to begin… next year / I'm planning to…",
      reactions: ["Exciting!", "Good luck!"]
    },
    {
      ask: "In a nutshell, what does English mean to you now?",
      keywords: ["in a nutshell", "english", "freedom|opportunity|identity|world"],
      minKeywords: 1,
      grammar: ["summary"],
      minWords: 20,
      hint: "Try: In a nutshell, English means…",
      reactions: ["Beautiful ending.", "Congratulations on your journey!"]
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
  vocab: ["mastery", "proficiency", "precision", "nuance", "subtlety", "a near-native command", "idiomatic", "effortless", "a lifelong learner", "intellectual curiosity", "polish", "refine", "versatility", "eloquence", "the road ahead"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
