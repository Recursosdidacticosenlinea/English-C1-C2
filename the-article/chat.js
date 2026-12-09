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
                "because"        giving reasons (because…)
                "call to action" a call to action
                "contrast"       contrast linkers (whereas, nevertheless…)
                "past simple"    past simple (I decided, we went…)
                "rhetorical"     rhetorical questions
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
    "Hi, I'm Clara! Today we're talking about magazine articles, hooks and engaging the reader.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What makes you keep reading an article?",
      keywords: ["hook", "headline|title", "anecdote", "engaging"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: I keep reading when… because…",
      reactions: ["Same here!", "Good point."]
    },
    {
      ask: "Give me a catchy title for an article about sleep.",
      keywords: ["sleep", "brain|dream|night|bed"],
      minKeywords: 1,
      grammar: [],
      minWords: 6,
      hint: "Try something like: Why Your Brain Hates Your Alarm Clock",
      reactions: ["I'd click on that!", "Very catchy."]
    },
    {
      ask: "Now start that article with a rhetorical question.",
      keywords: ["have you ever|did you know|why|what if"],
      minKeywords: 1,
      grammar: ["rhetorical"],
      minWords: 10,
      hint: "Try: Have you ever woken up more tired than when you went to bed?",
      reactions: ["Great hook!", "That grabs me."]
    },
    {
      ask: "Tell me a short anecdote that could open an article about a small change in your life.",
      keywords: ["last year|last month|one day|two years ago", "change", "decided"],
      minKeywords: 1,
      grammar: ["past simple"],
      minWords: 25,
      hint: "Start: Two years ago, I decided to…",
      reactions: ["What a lovely hook.", "I want to read more!"]
    },
    {
      ask: "What's the difference between an essay and an article?",
      keywords: ["essay", "article", "formal|informal", "reader"],
      minKeywords: 1,
      grammar: ["contrast"],
      minWords: 20,
      hint: "Try: An essay is formal, whereas an article…",
      reactions: ["Exactly.", "Spot on."]
    },
    {
      ask: "Speak directly to a reader who is stressed. Give them one piece of advice.",
      keywords: ["you|your", "try", "stress"],
      minKeywords: 1,
      grammar: ["call to action"],
      minWords: 18,
      hint: "Try: If you're anything like me,… Try it this weekend.",
      reactions: ["Very engaging!", "I feel motivated."]
    },
    {
      ask: "How would you end your article so readers remember it?",
      keywords: ["ending|end", "call to action", "question", "opening"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: I'd end with… because…",
      reactions: ["Great choice.", "Strong ending."]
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
  vocab: ["a headline", "a hook", "an anecdote", "a rhetorical question", "direct address", "the target reader", "a catchy title", "vivid language", "a call to action", "tone", "a punchline", "engaging", "a subheading", "a takeaway", "food for thought"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
