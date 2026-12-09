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
                "modal c2" fine modality (be to, needn't have, might as well…)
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
    "Hi, I'm Clara! Today we're talking about plans that went wrong, necessity and regret.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Tell me about something you needn't have done, because it turned out to be unnecessary.",
      keywords: ["needn't have", "unnecessary", "turned out"],
      minKeywords: 1,
      grammar: ["modal c2"],
      minWords: 25,
      hint: "Try: I needn't have brought an umbrella, because…",
      reactions: ["Ha, typical!", "That's frustrating."]
    },
    {
      ask: "Now something you didn't need to do, so you didn't.",
      keywords: ["didn't need to", "necessary"],
      minKeywords: 1,
      grammar: ["modal c2"],
      minWords: 20,
      hint: "Try: I didn't need to book, so I didn't…",
      reactions: ["Lucky!", "Perfect distinction."]
    },
    {
      ask: "Tell me about a plan that didn't happen. What was supposed to happen?",
      keywords: ["supposed to", "plan", "cancel|cancelled|instead"],
      minKeywords: 1,
      grammar: ["modal c2"],
      minWords: 25,
      hint: "Try: We were supposed to… but…",
      reactions: ["Oh no!", "Plans change."]
    },
    {
      ask: "Is there something someone ought to have done, but didn't?",
      keywords: ["ought to have", "should have", "regret|blame"],
      minKeywords: 1,
      grammar: ["modal c2"],
      minWords: 25,
      hint: "Try: My landlord ought to have fixed…",
      reactions: ["That's annoying.", "Fair criticism."]
    },
    {
      ask: "If you are to succeed in your next big goal, what must you do?",
      keywords: ["succeed", "goal", "must|need to"],
      minKeywords: 1,
      grammar: ["modal c2"],
      minWords: 25,
      hint: "Try: If I am to succeed, I will need to…",
      reactions: ["Great plan.", "Very determined."]
    },
    {
      ask: "Would you sooner stay home or go out on a rainy Saturday? Why?",
      keywords: ["would sooner|would rather", "rainy|rain", "stay home|go out"],
      minKeywords: 1,
      grammar: ["modal c2"],
      minWords: 20,
      hint: "Try: I'd sooner stay home because…",
      reactions: ["Sounds cosy.", "Fair choice."]
    },
    {
      ask: "There's nothing good on TV and it's late. What might as well happen?",
      keywords: ["might as well", "late", "bed|sleep"],
      minKeywords: 1,
      grammar: ["modal c2"],
      minWords: 15,
      hint: "Try: We might as well go to bed.",
      reactions: ["Ha, very true.", "Sensible!"]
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
  vocab: ["obligatory", "optional", "redundant", "unnecessary", "inevitable", "conceivable", "far-fetched", "a remote possibility", "a foregone conclusion", "in all probability", "against all odds", "by no means certain", "a moral obligation", "a reproach", "fate"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
