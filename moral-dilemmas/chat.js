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
                "concession"         concession (although, despite, albeit, much as…)
                "hypothesis"         hypotheses (Suppose…, What if…, Were we to…)
                "opinion"            giving your opinion
                "second conditional" second conditional (If I were…, I would…)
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
    "Hi, I'm Clara! Today we're talking about moral dilemmas and hypothetical thinking.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Suppose you could save five people by pulling a lever, but one would die. Would you?",
      keywords: ["lever|pull", "five|one", "save|die"],
      minKeywords: 1,
      grammar: ["hypothesis"],
      minWords: 25,
      hint: "Try: Supposing I had to choose, I would… because…",
      reactions: ["A difficult choice.", "Many people agree."]
    },
    {
      ask: "What if you had to push someone instead? Is it different?",
      keywords: ["push", "different", "responsible|murder"],
      minKeywords: 1,
      grammar: ["hypothesis"],
      minWords: 25,
      hint: "Try: What if… ? Were I to push him, I would feel…",
      reactions: ["Interesting distinction.", "That's the key question."]
    },
    {
      ask: "Would you lie to protect a friend?",
      keywords: ["lie", "protect", "friend", "honest|truth"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 25,
      hint: "Try: If my friend were in danger, I would…",
      reactions: ["Loyal!", "Very human."]
    },
    {
      ask: "Would you rather be honest or kind? Why?",
      keywords: ["honest", "kind", "truth", "hurt"],
      minKeywords: 1,
      grammar: ["hypothesis"],
      minWords: 25,
      hint: "Try: I'd rather be… because…",
      reactions: ["Interesting choice.", "Thoughtful."]
    },
    {
      ask: "Should a self-driving car protect its passengers or pedestrians?",
      keywords: ["self driving car", "passengers", "pedestrians", "programme|program"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 25,
      hint: "Give your view: In my view, it should… because…",
      reactions: ["Hard question!", "Good reasoning."]
    },
    {
      ask: "Is it high time society discussed AI ethics? Why?",
      keywords: ["high time", "ethics|ethical", "society", "decide|decision"],
      minKeywords: 1,
      grammar: ["hypothesis"],
      minWords: 20,
      hint: "Try: It's high time we decided…",
      reactions: ["Agreed!", "Very timely."]
    },
    {
      ask: "Do consequences or principles matter more to you?",
      keywords: ["consequences", "principles|principle", "rule|duty", "outcome"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: Although consequences matter, I think principles…",
      reactions: ["A deontologist!", "Very principled."]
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
  vocab: ["a dilemma", "a thought experiment", "the greater good", "the lesser of two evils", "a moral compass", "a grey area", "a matter of principle", "consequences", "intentions", "complicit", "justify", "a slippery slope", "a clear conscience", "morally defensible", "the end justifies the means"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
