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
                "because"         giving reasons (because…)
                "concession"      concession (although, despite, albeit, much as…)
                "evaluate"        evaluating claims (ostensibly, unfounded, misleading…)
                "past continuous" past continuous (was …-ing)
                "plan"            a plan (going to / will / trying to)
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
    "Hi, I'm Clara! Today we're talking about truth, misinformation and evaluating claims.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Have you ever believed fake news? What happened?",
      keywords: ["fake news|misinformation|disinformation", "believe|believed", "share|shared"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 25,
      hint: "Tell me: I was scrolling when I saw… and I believed it until…",
      reactions: ["It happens to everyone.", "Good lesson."]
    },
    {
      ask: "How do you decide if a source is reliable?",
      keywords: ["reliable source", "peer reviewed", "evidence", "credible"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: I trust a source when… because…",
      reactions: ["Smart approach.", "Very careful."]
    },
    {
      ask: "Evaluate a viral claim you've seen: is it unfounded, misleading or credible?",
      keywords: ["unfounded|misleading|credible|baseless", "claim", "evidence"],
      minKeywords: 1,
      grammar: ["evaluate"],
      minWords: 25,
      hint: "Try: The claim is ostensibly scientific, but it's unfounded because…",
      reactions: ["Great evaluation!", "Very precise."]
    },
    {
      ask: "What is cherry-picking? Give an example.",
      keywords: ["cherry pick", "data", "ignore|ignores"],
      minKeywords: 1,
      grammar: ["evaluate"],
      minWords: 25,
      hint: "Explain: Cherry-picking means… for example…",
      reactions: ["Exactly.", "Perfect definition."]
    },
    {
      ask: "Why do half-truths spread faster than lies?",
      keywords: ["half truth", "confirmation bias", "echo chamber", "verify"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: Because part of them can be verified, and confirmation bias…",
      reactions: ["Sharp!", "Very insightful."]
    },
    {
      ask: "Should social media remove false information, or is that censorship?",
      keywords: ["censorship", "remove", "free speech|freedom", "false"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: Although free speech matters,…",
      reactions: ["A difficult balance.", "Thoughtful."]
    },
    {
      ask: "What's one tip you'd give your family to avoid misinformation?",
      keywords: ["check", "source", "headline", "verify"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 25,
      hint: "Try: I'd tell them to check… before…",
      reactions: ["Great advice!", "Simple and effective."]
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
  vocab: ["post-truth", "disinformation", "misinformation", "a conspiracy theory", "an echo chamber", "confirmation bias", "cherry-pick", "taken out of context", "clickbait", "a reliable source", "peer-reviewed", "a fact-checker", "debunk", "spurious", "corroborate"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
