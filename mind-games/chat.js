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
                "because"  giving reasons (because…)
                "cleft"    cleft sentences (What I need is… / It was… that)
                "fronting" fronting (Strange though it may seem…, Much as…)
                "opinion"  giving your opinion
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
    "Hi, I'm Clara! Today we're talking about perception, magic tricks and how easily our minds are fooled.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Have you ever been completely fooled by a magic trick or an optical illusion? What happened?",
      keywords: ["fool", "optical illusion", "trick", "baffling", "fall for it"],
      minKeywords: 1,
      grammar: ["cleft"],
      minWords: 20,
      hint: "Use a cleft sentence: What surprised me was… / It was only when… that I realized…",
      reactions: ["Magicians are so clever!", "Baffling, right?"]
    },
    {
      ask: "Why do you think our attention is so easy to manipulate?",
      keywords: ["selective attention", "misdirection", "attention", "manipulate", "blind spot"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain why: It's because our brains… / What happens is that…",
      reactions: ["Exactly right.", "Good explanation."]
    },
    {
      ask: "Tell me about something you only understood much later. Use It wasn't until… that…",
      keywords: ["realize|realise|understand|understood", "later", "finally", "truth"],
      minKeywords: 1,
      grammar: ["cleft"],
      minWords: 20,
      hint: "Try: It wasn't until I was twenty that I understood…",
      reactions: ["What a moment of realization!", "Better late than never!"]
    },
    {
      ask: "Are you gullible or sceptical when you hear amazing stories? Give an example.",
      keywords: ["gullible", "sceptical|skeptical", "see through it", "fall for it", "fool"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your view and an example: Personally, I'm quite sceptical. For example…",
      reactions: ["Healthy scepticism!", "Interesting."]
    },
    {
      ask: "What's the one thing advertisers do to manipulate us? Use All they do is… or The thing that…",
      keywords: ["advert|advertising|advertiser", "manipulate", "misdirection", "cognitive bias", "trick"],
      minKeywords: 1,
      grammar: ["cleft"],
      minWords: 20,
      hint: "Use a cleft: All they do is… / The thing that works best is…",
      reactions: ["So true!", "Advertisers would hate that you know this."]
    },
    {
      ask: "Strange though it may seem, some people prefer not to know how a trick works. Are you one of them?",
      keywords: ["secret", "give the game away", "trick", "know|knowing", "magic"],
      minKeywords: 1,
      grammar: ["fronting"],
      minWords: 20,
      hint: "Try fronting: Much as I love magic, I… / Strange though it may seem, I…",
      reactions: ["Interesting choice!", "Fair enough!"]
    },
    {
      ask: "If you could ask a scientist one question about the mind, what would it be and why?",
      keywords: ["memory", "perception", "brain", "mind", "cognitive bias"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain your reason: What I'd like to know is… because…",
      reactions: ["Great question!", "I'd love to know that too."]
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
  vocab: ["sleight of hand", "misdirection", "an optical illusion", "selective attention", "fool someone", "fall for it", "see through it", "pull off a trick", "baffling", "gullible", "sceptical", "a blind spot", "cognitive bias", "manipulate", "give the game away"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
