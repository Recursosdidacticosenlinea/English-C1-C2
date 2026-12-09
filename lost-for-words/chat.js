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
                "because"      giving reasons (because…)
                "derived"      words with prefixes and suffixes (counterproductive, simplify…)
                "opinion"      giving your opinion
                "past perfect" past perfect (had + participle)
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
    "Hi, I'm Clara! Today we're talking about word formation: prefixes, suffixes and new words.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Which new words have you learned recently in English? How did you learn them?",
      keywords: ["prefix", "suffix", "word family|word families", "dictionary", "context"],
      minKeywords: 1,
      grammar: ["past perfect"],
      minWords: 18,
      hint: "Tell me: I had never heard the word… until…",
      reactions: ["Great word!", "Nice way to learn it."]
    },
    {
      ask: "Tell me about something that turned out to be counterproductive.",
      keywords: ["counterproductive", "opposite", "effect"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: It was counterproductive because…",
      reactions: ["Ha, I've done that too!", "Classic example."]
    },
    {
      ask: "Use at least two words with negative prefixes to describe a bad experience: un-, in-, ir-, dis-, mis-.",
      keywords: ["unhelpful|unfriendly|unreliable|unacceptable", "irresponsible|irrelevant|irregular", "dishonest|disorganized|disorganised", "misunderstand|misunderstood|mislead", "inaccurate|incompetent"],
      minKeywords: 1,
      grammar: ["derived"],
      minWords: 18,
      hint: "Example: The service was unreliable and the staff were disorganized.",
      reactions: ["Very precise!", "Great use of prefixes."]
    },
    {
      ask: "What's something people often overestimate or underestimate? Why?",
      keywords: ["overestimate", "underestimate", "overrated|underrated"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: People underestimate… because…",
      reactions: ["So true!", "Good observation."]
    },
    {
      ask: "Which job do you think is underpaid and overworked?",
      keywords: ["underpaid", "overworked", "underrated", "job|work"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your opinion: I think nurses are underpaid and overworked because…",
      reactions: ["I completely agree.", "Many people would agree."]
    },
    {
      ask: "How could we simplify everyday life? Use a verb ending in -ify or -ize.",
      keywords: ["simplify", "prioritize|prioritise", "modernize|modernise", "clarify", "digitize|digitise"],
      minKeywords: 1,
      grammar: ["derived"],
      minWords: 18,
      hint: "Example: We could simplify our routines and prioritize sleep.",
      reactions: ["Smart idea!", "Great verbs."]
    },
    {
      ask: "Moneywise or timewise, what's the best decision you've made this year?",
      keywords: ["moneywise|money wise", "timewise|time wise", "career wise|careerwise", "decision"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 18,
      hint: "Try: Moneywise, the best decision was… because…",
      reactions: ["Smart move!", "Very sensible."]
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
  vocab: ["counterproductive", "unmanageable", "misinterpret", "outnumber", "overestimate", "underrated", "irreplaceable", "decentralize", "simplify", "strengthen", "authenticity", "consumerism", "parenthood", "ownership", "career-wise"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
