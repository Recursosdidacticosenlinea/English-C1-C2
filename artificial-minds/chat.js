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
                "because"   giving reasons (because…)
                "future c1" future with nuance (set to, on the verge of…)
                "opinion"   giving your opinion
                "plan"      a plan (going to / will / trying to)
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
    "Hi, I'm Clara! Today we're talking about artificial intelligence and the future of work.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "How is AI already changing your studies or work?",
      keywords: ["algorithm|ai|chatbot", "automation", "machine learning", "already"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: AI is already… because…",
      reactions: ["Interesting!", "It's everywhere now."]
    },
    {
      ask: "Which jobs are set to change most in the next ten years?",
      keywords: ["job displacement", "automation", "upskilling", "set to"],
      minKeywords: 1,
      grammar: ["future c1"],
      minWords: 20,
      hint: "Try: Translators are set to… / Drivers are on the verge of…",
      reactions: ["Good prediction.", "Many experts agree."]
    },
    {
      ask: "What might AI be on the verge of doing that worries you?",
      keywords: ["deepfake", "facial recognition", "bias|algorithmic bias", "privacy"],
      minKeywords: 1,
      grammar: ["future c1"],
      minWords: 20,
      hint: "Try: AI is on the verge of… which worries me because…",
      reactions: ["A real concern.", "I worry about that too."]
    },
    {
      ask: "Do you think robots are bound to replace teachers? Why or why not?",
      keywords: ["replace", "human oversight", "teacher|teaching", "empathy|human"],
      minKeywords: 1,
      grammar: ["future c1"],
      minWords: 20,
      hint: "Try: In all likelihood, robots won't… because…",
      reactions: ["Reassuring!", "Good argument."]
    },
    {
      ask: "Who should regulate AI: governments, companies or users?",
      keywords: ["regulation", "transparency", "government", "companies"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your view: In my view,… should regulate it because…",
      reactions: ["Strong view.", "Good reasoning."]
    },
    {
      ask: "Whether AI will be fair remains to be seen. What's your prediction?",
      keywords: ["bias", "fair|fairly", "remains to be seen", "inequality"],
      minKeywords: 1,
      grammar: ["future c1"],
      minWords: 20,
      hint: "Try: It remains to be seen whether… but I think it's likely to…",
      reactions: ["A careful prediction.", "Very nuanced."]
    },
    {
      ask: "What skill will you need most in an AI world? What are you going to do about it?",
      keywords: ["upskilling", "skill", "critical thinking|creativity", "learn"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 20,
      hint: "Tell me your plan: I'm going to… / I'm planning to…",
      reactions: ["Smart plan!", "Future-proof!"]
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
  vocab: ["an algorithm", "machine learning", "automation", "a chatbot", "training data", "algorithmic bias", "autonomous vehicles", "facial recognition", "a deepfake", "job displacement", "upskilling", "regulation", "transparency", "human oversight", "cutting-edge"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
