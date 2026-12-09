/* Chatbot conversation for this unit (Speaking → "Talk with Clara").
   You can edit everything here without touching the program:

   bot        name, initials for the avatar, and voice ("m" = man, "f" = woman)
   hello      what the bot says at the start (one bubble per line)
   questions  6–8 questions, in order. Each question has:
     ask        the question (shown and read aloud)
     keywords   unit words or expressions that count. Write the base form:
                "weigh up the pros and cons" also accepts "weighed up the pros and cons"…
                Write alternatives with |  →  "spoilt for choice|spoiled for choice"
                ("someone" accepts any person; "my" accepts my, your, his, her, our, their)
     minKeywords  how many keywords the answer needs (0 = none required)
     grammar    structures the answer must use. Choose from:
                "cond inversion"  Had I known… / Should you… / Were I you…
                "had inversion"   Had I known…, I would have…
                "should were"     Should you… / Were I you…
                "alt if"          supposing, providing, as long as, on condition that, unless…
                "but for"         but for… / if it hadn't been for…
                "would have"      would have + participle
                "because"         a reason: because, since, so, that's why…
                "opinion"         I think, in my view, personally…
                "contrast"        whereas, although, however, nevertheless…
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end */
window.CHAT = {
  bot: { name: "Clara", initials: "C", voice: "f" },
  hello: [
    "Hi, I'm Clara! Today we're talking about decisions: big ones, small ones and the ones we regret.",
    "I'll ask you eight questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What kinds of decisions do you find hardest to make, and why?",
      keywords: ["decision", "make up my mind|make my mind up", "tough call", "second guess", "weigh up|weigh the pros and cons|pros and cons", "choose|chose|chosen|choice"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Tell me why. Use because or since: I find it hard to make up my mind about… because…",
      reactions: ["I know exactly what you mean.", "That's a very common struggle."]
    },
    {
      ask: "Think about a long, busy day. When did you notice decision fatigue, and how did it affect your choices?",
      keywords: ["decision fatigue", "tired|exhausted|drained", "snap decision", "end of the day|evening|night", "choose|chose|chosen|choice"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain the effect: By the evening I was so tired that… / I made a snap decision because…",
      reactions: ["That's decision fatigue in action!", "Interesting. The brain really does get tired."]
    },
    {
      ask: "Tell me about a decision you regret. Had you known then what you know now, what would you have done?",
      keywords: ["regret", "have second thoughts", "on a whim", "snap decision", "decision|decide", "choose|chose|chosen|choice", "mistake", "differently"],
      minKeywords: 1,
      grammar: ["had inversion", "would have"],
      minWords: 25,
      hint: "Try the inversion from the unit: Had I known…, I would have… (for example: Had I known how expensive it was, I would have saved more).",
      reactions: ["That's a really honest answer.", "We all have a decision like that. Thank you for sharing it."]
    },
    {
      ask: "Supposing you were offered your dream job abroad tomorrow, would you accept it? Under what conditions?",
      keywords: ["weigh up|weigh the pros and cons|pros and cons", "opt for", "rule out", "tough call", "abroad|another country"],
      minKeywords: 1,
      grammar: ["alt if"],
      minWords: 25,
      hint: "Give your conditions with supposing, providing, as long as, on condition that or unless: I'd accept it, providing that…",
      reactions: ["What a tough call!", "Those sound like very sensible conditions."]
    },
    {
      ask: "Are you an impulsive person, or do you deliberate for a long time before deciding? Give me an example.",
      keywords: ["impulsive", "deliberate", "on a whim", "sit on the fence", "snap decision", "have second thoughts"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 25,
      hint: "Say what you think and give an example: Personally, I think I'm quite impulsive. For example, last year I…",
      reactions: ["Ha! That example says it all.", "Interesting. I think I'm a bit like that too."]
    },
    {
      ask: "Is more choice always better? Think of shopping, streaming or dating apps.",
      keywords: ["paradox of choice", "spoilt for choice|spoiled for choice", "no brainer", "option", "choice"],
      minKeywords: 1,
      grammar: ["contrast"],
      minWords: 25,
      hint: "Compare both sides with whereas, although or however: Although more options sound good, the paradox of choice…",
      reactions: ["That's exactly the paradox of choice!", "Good point. Too many options can be exhausting."]
    },
    {
      ask: "But for one person or event in your life, which important decision would you never have made?",
      keywords: ["opt for", "make up my mind|make my mind up", "decision", "choose|chose|chosen|choice", "persuade|encourage|convince"],
      minKeywords: 1,
      grammar: ["but for", "would have"],
      minWords: 25,
      hint: "Use but for or if it hadn't been for: But for my aunt, I would never have studied medicine.",
      reactions: ["What a lovely story.", "It's amazing how one person can change everything."]
    },
    {
      ask: "A friend is exhausted and has to make a big decision tonight. What advice would you give them?",
      keywords: ["decision fatigue", "make up my mind|make my mind up", "sleep on it", "weigh up|weigh the pros and cons|pros and cons", "snap decision", "rule out"],
      minKeywords: 1,
      grammar: ["should were"],
      minWords: 25,
      hint: "Start your advice with an inversion: Should you feel too tired, sleep on it. / Were I you, I would…",
      reactions: ["That's excellent advice.", "Your friend is lucky to have you!"]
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
  vocab: [
    "weigh up|weigh the pros and cons|pros and cons", "second guess", "on a whim", "tough call", "sit on the fence",
    "make up my mind|make my mind up", "no brainer", "spoilt for choice|spoiled for choice", "have second thoughts",
    "snap decision", "opt for", "rule out", "deliberate", "impulsive", "paradox of choice", "decision fatigue"
  ],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
