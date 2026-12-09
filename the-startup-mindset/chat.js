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
                "opinion"            giving your opinion
                "past simple"        past simple (I decided, we went…)
                "plan"               a plan (going to / will / trying to)
                "second conditional" second conditional (If I were…, I would…)
                "would rather"       would rather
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
    "Hi, I'm Clara! Today we're talking about startups and growing a business.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "If you could set up a business, what would it be?",
      keywords: ["set up", "start up|startup", "business", "niche"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 20,
      hint: "Try: If I set up a business, I would…",
      reactions: ["Great idea!", "I'd be a customer."]
    },
    {
      ask: "How would you scale up that business in five years?",
      keywords: ["scale up", "branch out", "take on", "break into"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 20,
      hint: "Tell me your plan: We would scale up by… and branch out into…",
      reactions: ["Ambitious!", "That's a solid growth plan."]
    },
    {
      ask: "What's the biggest risk for a new company? Why do so many go bust?",
      keywords: ["go bust", "cash flow", "fall behind", "run out of", "competitor"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: Many go bust because they fall behind on…",
      reactions: ["Very realistic.", "That's the hard truth."]
    },
    {
      ask: "Tell me about a company that pivoted or changed direction.",
      keywords: ["pivot", "phase out", "change direction", "branch out"],
      minKeywords: 1,
      grammar: ["past simple"],
      minWords: 20,
      hint: "Tell me: The company started as… and then it pivoted to…",
      reactions: ["Interesting story!", "A smart pivot."]
    },
    {
      ask: "Would you rather bootstrap your startup or look for investors? Why?",
      keywords: ["bootstrap|bootstrapping", "investor", "seed funding", "pull out"],
      minKeywords: 1,
      grammar: ["would rather"],
      minWords: 20,
      hint: "Try: I'd rather… because…",
      reactions: ["Fair point!", "Very independent."]
    },
    {
      ask: "Imagine an investor pulls out of your deal. What do you do?",
      keywords: ["pull out", "draw up", "look into", "rule out"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 20,
      hint: "Tell me your plan: I would draw up a new plan and look into…",
      reactions: ["Very calm under pressure.", "Smart response."]
    },
    {
      ask: "Would you like to work in a startup or a big company? Why?",
      keywords: ["startup", "big company|corporation", "burn out", "take on"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your view: Personally, I'd prefer… because…",
      reactions: ["Good reasons.", "Interesting choice."]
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
  vocab: ["a startup", "an entrepreneur", "seed funding", "an investor", "bootstrapping", "pivot", "a pitch", "market share", "cash flow", "break even", "a niche", "a competitor", "a business model", "burn out", "go bust"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
