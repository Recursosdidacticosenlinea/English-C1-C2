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
                "cause" cause and effect (stem from, lead to, result in…)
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
    "Hi, I'm Clara! Today we're talking about causes, consequences and correlation.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What do you think causes stress among students?",
      keywords: ["stress", "pressure", "exam|deadline", "root cause"],
      minKeywords: 1,
      grammar: ["cause"],
      minWords: 20,
      hint: "Try: Stress stems from… / It's caused by…",
      reactions: ["Very true.", "Clear explanation."]
    },
    {
      ask: "Tell me about something that had a knock-on effect in your life.",
      keywords: ["knock on effect", "consequence", "result"],
      minKeywords: 1,
      grammar: ["cause"],
      minWords: 20,
      hint: "Try: Moving city led to… which resulted in…",
      reactions: ["Interesting chain!", "One thing leads to another."]
    },
    {
      ask: "What's the difference between correlation and causation? Give an example.",
      keywords: ["correlation", "causation", "linked to|associated with", "confounding factor"],
      minKeywords: 1,
      grammar: ["cause"],
      minWords: 20,
      hint: "Try: Ice cream is linked to drowning, but it doesn't cause it…",
      reactions: ["Perfect example!", "Exactly right."]
    },
    {
      ask: "Describe a vicious circle you've experienced.",
      keywords: ["vicious circle", "worse", "because"],
      minKeywords: 1,
      grammar: ["cause"],
      minWords: 20,
      hint: "Try: Bad sleep led to stress, which led to worse sleep…",
      reactions: ["Classic vicious circle.", "Hard to break!"]
    },
    {
      ask: "What brought about the biggest change in your city recently?",
      keywords: ["bring about", "trigger", "change", "result in"],
      minKeywords: 1,
      grammar: ["cause"],
      minWords: 20,
      hint: "Try: The new metro brought about… / It was triggered by…",
      reactions: ["Good example.", "Interesting."]
    },
    {
      ask: "Why are fewer people having children? Give at least two causes.",
      keywords: ["birth rate", "cost of living|housing", "education|career", "contribute to"],
      minKeywords: 1,
      grammar: ["cause"],
      minWords: 20,
      hint: "Try: It stems from… and high costs contribute to…",
      reactions: ["Good analysis.", "Complex issue."]
    },
    {
      ask: "What's one solution to a problem in your city, and what effect would it have?",
      keywords: ["solution", "result in|lead to", "reduce", "effect"],
      minKeywords: 1,
      grammar: ["cause"],
      minWords: 20,
      hint: "Try: More buses would lead to… and result in…",
      reactions: ["Great idea!", "Logical!"]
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
  vocab: ["the root cause", "a contributing factor", "a trigger", "a knock-on effect", "a side effect", "a vicious circle", "a chain reaction", "an outcome", "repercussions", "a correlation", "causation", "a confounding factor", "the underlying cause", "a long-term consequence", "unintended"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
