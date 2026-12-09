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
                "comparative"     precise comparisons (far more, nowhere near as…)
                "past continuous" past continuous (was …-ing)
                "past perfect"    past perfect (had + participle)
                "understatement"  understatement (not bad, hardly ideal, a bit of a…)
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
    "Hi, I'm Clara! Today we're talking about implied meaning, hints and reading between the lines.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Has anyone ever said something polite that really meant no? What did they say?",
      keywords: ["bear it in mind", "think about it", "hint", "polite"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 25,
      hint: "Tell me: I was asking for… and they said they'd bear it in mind, which really meant…",
      reactions: ["Classic!", "Reading between the lines!"]
    },
    {
      ask: "What do people really mean when they say That's very brave?",
      keywords: ["brave", "risky|unwise|foolish", "mean|imply"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: It usually means… because…",
      reactions: ["Exactly!", "Spot on."]
    },
    {
      ask: "Give me an example of understatement from your own life.",
      keywords: ["understatement", "a bit", "not bad|not ideal"],
      minKeywords: 1,
      grammar: ["understatement"],
      minWords: 25,
      hint: "Try: After the hurricane, I said it was a bit windy…",
      reactions: ["Ha! Very British.", "Lovely understatement."]
    },
    {
      ask: "You're cold and the window is open. Drop a hint instead of asking directly.",
      keywords: ["cold|chilly", "window", "isn't it"],
      minKeywords: 1,
      grammar: ["understatement"],
      minWords: 10,
      hint: "Try: It's a little chilly in here, isn't it?",
      reactions: ["I'll close the window!", "Perfect hint."]
    },
    {
      ask: "Why do misunderstandings happen between direct and indirect cultures?",
      keywords: ["direct", "indirect", "culture|cultural", "literally"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: They happen because one side takes things literally while…",
      reactions: ["Great explanation.", "Very insightful."]
    },
    {
      ask: "Tell me about a hint you completely missed.",
      keywords: ["hint", "miss|missed", "realize|realise", "take a hint"],
      minKeywords: 1,
      grammar: ["past perfect"],
      minWords: 25,
      hint: "Try: I only realized later that she had been hinting…",
      reactions: ["Oops!", "We've all done that."]
    },
    {
      ask: "Is your culture more direct or indirect? Give an example.",
      keywords: ["direct", "indirect", "polite", "culture"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 25,
      hint: "Compare: We're far more indirect than… / nowhere near as direct as…",
      reactions: ["Interesting!", "Great example."]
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
  vocab: ["imply", "infer", "an implication", "a hint", "drop a hint", "take a hint", "read between the lines", "subtext", "understatement", "tongue-in-cheek", "a veiled criticism", "pick up on", "miss the point", "take something literally", "read the room"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
