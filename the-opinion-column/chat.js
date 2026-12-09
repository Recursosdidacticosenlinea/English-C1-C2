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
                "because"     giving reasons (because…)
                "concession"  concession (although, despite, albeit, much as…)
                "past simple" past simple (I decided, we went…)
                "signposting" signposting (Let me be clear, The point is, Turning to…)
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
    "Hi, I'm Clara! Today we're talking about opinion columns, voice and persuasive argument.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What topic do you feel strongly about? State your position clearly.",
      keywords: ["position|argue|argument", "strongly", "believe"],
      minKeywords: 1,
      grammar: ["signposting"],
      minWords: 25,
      hint: "Try: Let me be clear: I believe…",
      reactions: ["A clear voice!", "Strong opening."]
    },
    {
      ask: "Start your column with a personal moment or image.",
      keywords: ["last week|last year|yesterday|every morning", "I"],
      minKeywords: 1,
      grammar: ["past simple"],
      minWords: 25,
      hint: "Try: Last Tuesday, at eleven at night, my son was still…",
      reactions: ["Very vivid!", "That pulls me in."]
    },
    {
      ask: "Give one piece of evidence that supports your argument.",
      keywords: ["evidence", "research|study|studies", "data|numbers"],
      minKeywords: 1,
      grammar: ["signposting"],
      minWords: 25,
      hint: "Try: Consider the evidence: research shows that…",
      reactions: ["Convincing!", "Good evidence."]
    },
    {
      ask: "Now present the strongest objection fairly.",
      keywords: ["some will say", "objection", "point|fair"],
      minKeywords: 1,
      grammar: ["signposting"],
      minWords: 25,
      hint: "Try: Some will say that…, and they have a point.",
      reactions: ["Very fair.", "No straw man!"]
    },
    {
      ask: "Answer that objection.",
      keywords: ["but", "misses the point", "perhaps"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: Perhaps. But… / That may be true, but it misses the point…",
      reactions: ["Great rebuttal!", "Well answered."]
    },
    {
      ask: "Use this or such to link two of your ideas.",
      keywords: ["this", "such"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Try: Such pressure… This matters because…",
      reactions: ["Nicely linked.", "Cohesive!"]
    },
    {
      ask: "Give me your final line, one that returns to your opening image.",
      keywords: ["now", "asleep|again|still"],
      minKeywords: 1,
      grammar: [],
      minWords: 12,
      hint: "Try: He's asleep by nine now. His fractions are no worse for it.",
      reactions: ["What a kicker!", "Memorable ending."]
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
  vocab: ["a column", "a columnist", "an op-ed", "voice", "a hot take", "contrarian", "a straw man", "head-on", "make the case for", "cohesion", "signposting", "a throughline", "a kicker", "polemical", "tongue-in-cheek"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
