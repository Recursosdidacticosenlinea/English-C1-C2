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
                "narrative" storytelling (So I'm…, this guy, and he goes…)
                "vague"     vague language (kind of, or so, -ish…)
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
    "Hi, I'm Clara! Today we're talking about telling anecdotes and spoken storytelling.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Tell me the start of a funny or embarrassing story. Hook me!",
      keywords: ["never guess", "so this is", "funny|embarrassing"],
      minKeywords: 1,
      grammar: ["narrative"],
      minWords: 18,
      hint: "Try: You'll never guess what happened. So I'm at the airport…",
      reactions: ["I'm hooked!", "Go on!"]
    },
    {
      ask: "Set the scene using the present tense: where are you, who's there?",
      keywords: ["so I'm|so we're", "this guy|this woman", "right"],
      minKeywords: 1,
      grammar: ["narrative"],
      minWords: 18,
      hint: "Try: So I'm standing there, and this guy comes up to me…",
      reactions: ["Vivid!", "I can picture it."]
    },
    {
      ask: "Add some vague language: kind of, or so, -ish.",
      keywords: ["kind of|sort of", "or so|ish", "or something"],
      minKeywords: 1,
      grammar: ["vague"],
      minWords: 15,
      hint: "Try: It was six-ish, and there were twenty people or so…",
      reactions: ["Very natural!", "Sounds like a native."]
    },
    {
      ask: "Build the tension: what happened next?",
      keywords: ["out of nowhere", "all of a sudden", "then"],
      minKeywords: 1,
      grammar: ["narrative"],
      minWords: 18,
      hint: "Try: And then, out of nowhere,…",
      reactions: ["Oh no!", "Ooh, tension!"]
    },
    {
      ask: "Deliver the punchline quickly.",
      keywords: ["to cut a long story short", "anyway", "turned out"],
      minKeywords: 1,
      grammar: ["narrative"],
      minWords: 15,
      hint: "Try: To cut a long story short,…",
      reactions: ["Ha! Brilliant.", "Great punchline!"]
    },
    {
      ask: "Now you're the listener. React to a friend who tells you they missed their flight.",
      keywords: ["no way", "you're kidding|seriously", "what a nightmare|oh no", "and then what"],
      minKeywords: 1,
      grammar: [],
      minWords: 6,
      hint: "React: No way! What a nightmare! And then what?",
      reactions: ["Great listener!", "Very natural reactions."]
    },
    {
      ask: "What makes someone a good storyteller?",
      keywords: ["storyteller", "timing", "detail", "pause|punchline"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: A good storyteller… because…",
      reactions: ["So true.", "Good insight."]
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
  vocab: ["You'll never guess what happened", "So, there I was", "out of nowhere", "all of a sudden", "to cut a long story short", "Anyway", "As it turned out", "The funny thing is", "I couldn't believe my eyes", "No way", "You're kidding", "And then what", "That's hilarious", "What a nightmare", "I'd have died"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
