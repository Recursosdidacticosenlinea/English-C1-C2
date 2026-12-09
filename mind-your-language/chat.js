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
                "formal"          formal language (I would be grateful if…)
                "past continuous" past continuous (was …-ing)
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
    "Hi, I'm Clara! Today we're talking about register: how we speak differently to friends, bosses and strangers.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Who do you speak most formally to in your life? How does your language change?",
      keywords: ["formal", "informal", "register", "polite", "tone"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: I'm more formal with… because…",
      reactions: ["Very interesting.", "Everyone does that."]
    },
    {
      ask: "Imagine you're leaving a voicemail for a university office. Ask them to send you a document, formally.",
      keywords: ["document", "send", "grateful|appreciate", "please"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 20,
      hint: "Be formal: I would be grateful if you could… / I am writing with regard to…",
      reactions: ["Perfectly formal!", "Very professional."]
    },
    {
      ask: "Now tell a friend the same thing, informally.",
      keywords: ["send", "stuff|thing|doc|document", "hey|hi"],
      minKeywords: 1,
      grammar: [],
      minWords: 15,
      hint: "Be relaxed: Hey, can you send me…?",
      reactions: ["Ha, much more relaxed!", "Perfect switch of register."]
    },
    {
      ask: "Give me two phrasal verbs and their formal equivalents, and use them in a sentence.",
      keywords: ["find out|ascertain", "put off|postpone", "look into|investigate", "set up|establish", "get rid of|eliminate"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 20,
      hint: "Example: We will look into it, or more formally, we will investigate the matter.",
      reactions: ["Excellent pair!", "Great register work."]
    },
    {
      ask: "Have you ever sounded too formal or too casual by mistake? What happened?",
      keywords: ["too formal|too casual", "stilted", "blunt", "chatty", "inappropriate|appropriate"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 20,
      hint: "Tell the story: I was writing to… and I sounded…",
      reactions: ["Oops! That happens.", "Good lesson learned."]
    },
    {
      ask: "Do you code-switch between languages or dialects? When?",
      keywords: ["code switching|code switch", "language|dialect", "spanish|english", "switch"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain when and why: I switch to… when… because…",
      reactions: ["Fascinating!", "Very common among bilinguals."]
    },
    {
      ask: "Why is jargon a problem in formal writing? Give an example.",
      keywords: ["jargon", "audience", "clear|clarity", "confuse|confusing"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: Jargon is a problem because…",
      reactions: ["Exactly.", "Good example."]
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
  vocab: ["register", "tone", "formal", "informal", "colloquial", "slang", "jargon", "neutral", "polite", "blunt", "stilted", "chatty", "audience", "code-switching", "appropriate"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
