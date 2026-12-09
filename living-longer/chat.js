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
                "both sides"         presenting both sides
                "concede"            conceding (Granted…, I accept that…)
                "opinion"            giving your opinion
                "participle"         participle clauses (Having…, Walking…)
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
    "Hi, I'm Clara! Today we're talking about ageing and how to live a long, happy life.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Tell me about the oldest person you know. What's their secret?",
      keywords: ["longevity", "elderly", "sprightly", "secret"],
      minKeywords: 1,
      grammar: ["participle"],
      minWords: 20,
      hint: "Try a participle clause: Having worked outdoors all her life, she…",
      reactions: ["What an inspiration!", "Lovely."]
    },
    {
      ask: "What habits help people live longer, in your opinion?",
      keywords: ["sedentary lifestyle", "exercise|walking", "diet|beans|vegetables", "sense of purpose|friends"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your view: In my view, the key is… because…",
      reactions: ["Very wise.", "Science agrees."]
    },
    {
      ask: "Would you like to live to a hundred? Why or why not?",
      keywords: ["centenarian", "hundred|100", "health|healthy", "dementia|frail"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 20,
      hint: "Try: If I lived to a hundred, I would… as long as…",
      reactions: ["Fair condition!", "Interesting."]
    },
    {
      ask: "With populations ageing, what problems will countries face?",
      keywords: ["ageing population|aging population", "pension", "retirement", "carers|care"],
      minKeywords: 1,
      grammar: ["participle"],
      minWords: 20,
      hint: "Try: With populations ageing, governments will…",
      reactions: ["Big challenge.", "Good analysis."]
    },
    {
      ask: "Should the retirement age go up? Give both sides.",
      keywords: ["retirement age|retire", "pension", "work longer", "unpopular"],
      minKeywords: 1,
      grammar: ["both sides"],
      minWords: 20,
      hint: "Try: On the one hand,… On the other hand,…",
      reactions: ["Balanced!", "Good both sides."]
    },
    {
      ask: "Asked about their secret, what do very old people usually say?",
      keywords: ["walking|exercise", "family|friends", "humour|humor|laugh", "purpose"],
      minKeywords: 1,
      grammar: ["participle"],
      minWords: 18,
      hint: "Try: Asked about their secret, they usually mention…",
      reactions: ["So true.", "Nice structure!"]
    },
    {
      ask: "All things considered, is a long life always a good life?",
      keywords: ["all things considered", "quality of life", "health", "lonely|loneliness"],
      minKeywords: 1,
      grammar: ["concede"],
      minWords: 20,
      hint: "Try: All things considered,… although I accept that…",
      reactions: ["A thoughtful answer.", "Very balanced."]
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
  vocab: ["life expectancy", "longevity", "centenarian", "an ageing population", "the elderly", "retirement", "a pension", "dementia", "cognitive decline", "a sedentary lifestyle", "frail", "sprightly", "a blue zone", "intergenerational", "well into your nineties"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
