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
                "past continuous" past continuous (was …-ing)
                "past simple"     past simple (I decided, we went…)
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
    "Hi, I'm Clara! Today we're talking about creativity and inspiration.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Where do your best ideas come from? When did you last come up with something new?",
      keywords: ["come up with", "idea", "inspiration"],
      minKeywords: 1,
      grammar: ["past simple"],
      minWords: 25,
      hint: "Try: I came up with… when I was…",
      reactions: ["What a creative moment!", "Inspiring."]
    },
    {
      ask: "Tell me about a creative block you came up against.",
      keywords: ["come up against", "writer's block|block", "stuck"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 25,
      hint: "Try: I came up against a block while I was…",
      reactions: ["That's tough.", "It happens to everyone."]
    },
    {
      ask: "Is there something you keep putting off or never get round to doing?",
      keywords: ["get round to|get around to", "put off", "never"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Try: I never get round to… because…",
      reactions: ["Ha, we all have one!", "Maybe this weekend?"]
    },
    {
      ask: "Which artist or creator do you look up to, and why?",
      keywords: ["look up to", "artist|writer|musician|chef", "admire"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Try: I look up to… because…",
      reactions: ["Great choice.", "Very inspiring."]
    },
    {
      ask: "Did something you made ever fail to live up to your expectations?",
      keywords: ["live up to", "expectations", "disappoint|disappointed"],
      minKeywords: 1,
      grammar: ["past simple"],
      minWords: 25,
      hint: "Try: My first painting didn't live up to…",
      reactions: ["Next time!", "Part of the process."]
    },
    {
      ask: "What do you draw on when you need inspiration?",
      keywords: ["draw on", "memories|experience|nature|music", "inspiration"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Try: I draw on… because…",
      reactions: ["Lovely.", "Beautiful source."]
    },
    {
      ask: "Is creativity a talent or a habit? Sum up your view.",
      keywords: ["talent", "habit", "sum up", "practice|practise"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: Although talent helps, creativity is mostly… To sum up,…",
      reactions: ["Well argued.", "Research agrees!"]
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
  vocab: ["writer's block", "a blank canvas", "think outside the box", "a flash of inspiration", "a brainstorm", "trial and error", "a work in progress", "a creative rut", "a muse", "a breakthrough", "experimental", "derivative", "a masterpiece", "a perfectionist", "the creative process"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
