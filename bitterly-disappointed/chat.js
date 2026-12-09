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
                "certainty"       degrees of certainty (bound to, may well…)
                "opinion"         giving your opinion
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
    "Hi, I'm Clara! Today we're talking about strong feelings: disappointment, delight and everything in between.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Tell me about a time you were bitterly disappointed.",
      keywords: ["bitterly disappointed", "deeply disappointed", "let down"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 20,
      hint: "Tell the story: I was really looking forward to… and I was bitterly disappointed when…",
      reactions: ["Oh no, I'm sorry!", "That must have been hard."]
    },
    {
      ask: "Have you ever been deeply moved by a film, song or letter?",
      keywords: ["deeply moved", "deeply touched", "moving"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain why: I was deeply moved because…",
      reactions: ["How beautiful.", "That sounds very special."]
    },
    {
      ask: "What's something that's highly unlikely to happen in your life? And something entirely possible?",
      keywords: ["highly unlikely", "entirely possible|perfectly possible", "virtually impossible"],
      minKeywords: 1,
      grammar: ["certainty"],
      minWords: 20,
      hint: "Try: It's highly unlikely that I'll… but it's entirely possible that…",
      reactions: ["Ha, good examples!", "Nice contrast."]
    },
    {
      ask: "Recommend a place or a book strongly. Why should I go or read it?",
      keywords: ["strongly recommend|highly recommend", "utterly", "genuinely"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Try: I strongly recommend… because it's utterly…",
      reactions: ["Sold!", "I'll add it to my list."]
    },
    {
      ask: "Describe a moment when you were acutely aware of everyone looking at you.",
      keywords: ["acutely aware", "painfully shy", "embarrassed"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 20,
      hint: "Tell me: I was giving a speech and I was acutely aware of…",
      reactions: ["We've all been there!", "That sounds intense."]
    },
    {
      ask: "Is there anything you firmly believe that most people disagree with?",
      keywords: ["firmly believe", "strongly disagree", "seriously doubt"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Try: I firmly believe that… although most people…",
      reactions: ["Interesting opinion!", "Brave answer."]
    },
    {
      ask: "Tell me something you vaguely remember from childhood, and something you distinctly remember.",
      keywords: ["vaguely remember", "distinctly remember"],
      minKeywords: 1,
      grammar: [],
      minWords: 20,
      hint: "Try: I vaguely remember… but I distinctly remember…",
      reactions: ["Lovely memories.", "Memory is fascinating."]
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
  vocab: ["bitterly disappointed", "deeply offended", "painfully shy", "acutely aware", "highly unlikely", "entirely possible", "fully aware", "utterly ridiculous", "blissfully unaware", "wildly inaccurate", "strongly recommend", "sincerely apologize", "firmly believe", "vaguely remember", "seriously consider"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
