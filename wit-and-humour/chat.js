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
                "irony"          irony and humour (Oh great, Nothing says… like…)
                "understatement" understatement (not bad, hardly ideal, a bit of a…)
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
    "Hi, I'm Clara! Today we're talking about irony, understatement and humour.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What kind of humour do you enjoy most?",
      keywords: ["irony|ironic", "sarcasm|sarcastic", "self deprecating", "dry humour|dry humor|deadpan"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: I love… because…",
      reactions: ["Great taste!", "Same here."]
    },
    {
      ask: "Describe a terrible day with irony.",
      keywords: ["lovely|wonderful|perfect|great", "day"],
      minKeywords: 1,
      grammar: ["irony"],
      minWords: 20,
      hint: "Try: Oh, what a lovely day: the bus left without me…",
      reactions: ["Ha!", "Perfect irony."]
    },
    {
      ask: "Now describe a disaster with understatement.",
      keywords: ["bit of a|a little|not my best"],
      minKeywords: 1,
      grammar: ["understatement"],
      minWords: 15,
      hint: "Try: It was a bit of a rough start…",
      reactions: ["Very British!", "Lovely understatement."]
    },
    {
      ask: "Make a self-deprecating joke about yourself.",
      keywords: ["I'm not saying|i am not saying|my cooking|my singing|my dancing"],
      minKeywords: 1,
      grammar: ["understatement"],
      minWords: 18,
      hint: "Try: I'm not saying I'm a bad cook, but…",
      reactions: ["Ha! Brilliant.", "Very funny."]
    },
    {
      ask: "Why can sarcasm be dangerous in a second language?",
      keywords: ["sarcasm", "rude|offend", "tone"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: Because if people aren't sure you're joking,…",
      reactions: ["Exactly.", "Good point."]
    },
    {
      ask: "Use Nothing says… like… to joke about something annoying.",
      keywords: ["nothing says"],
      minKeywords: 1,
      grammar: ["irony"],
      minWords: 12,
      hint: "Try: Nothing says romance like a parking ticket.",
      reactions: ["Ha!", "Perfect structure."]
    },
    {
      ask: "What humour in your culture would visitors find strange?",
      keywords: ["culture", "visitors|foreigners|tourists", "joke|jokes"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: Visitors might find… strange because…",
      reactions: ["Fascinating.", "Interesting!"]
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
  vocab: ["irony", "sarcasm", "understatement", "overstatement", "deadpan", "self-deprecating", "dry humour", "a punchline", "a running joke", "tongue-in-cheek", "witty", "corny", "satire", "it went over my head", "keep a straight face"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
