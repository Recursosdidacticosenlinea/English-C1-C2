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
                "prep phrase" formal phrases (in light of, in the wake of…)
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
    "Hi, I'm Clara! Today we're talking about cultural heritage and who owns the past.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "What part of your local heritage are you proudest of?",
      keywords: ["heritage", "tradition", "festival|craft|cuisine|building", "intangible heritage"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: I'm proudest of… because…",
      reactions: ["Beautiful choice.", "What a treasure!"]
    },
    {
      ask: "Should museums return objects taken during the colonial era?",
      keywords: ["restitution|repatriation", "colonial", "artefact|artifact", "museum"],
      minKeywords: 1,
      grammar: ["prep phrase"],
      minWords: 20,
      hint: "Try: In light of history, they should… / On behalf of the community,…",
      reactions: ["A strong view.", "Important debate."]
    },
    {
      ask: "In the wake of mass tourism, what happens to traditions?",
      keywords: ["tourism|tourist", "commercialize|commercialise", "authentic", "tradition"],
      minKeywords: 1,
      grammar: ["prep phrase"],
      minWords: 20,
      hint: "Try: In the wake of mass tourism, traditions are…",
      reactions: ["Sadly true.", "Good observation."]
    },
    {
      ask: "How can young people help preserve a dying craft or language?",
      keywords: ["preserve|preservation", "safeguard", "craft|language", "community"],
      minKeywords: 1,
      grammar: ["prep phrase"],
      minWords: 20,
      hint: "Try: By means of social media, young people can…",
      reactions: ["Great idea!", "Very creative."]
    },
    {
      ask: "Is tourism good or bad for heritage sites? Use at the expense of.",
      keywords: ["at the expense of", "tourism", "residents|locals", "heritage site"],
      minKeywords: 1,
      grammar: ["prep phrase"],
      minWords: 20,
      hint: "Try: Tourism grows at the expense of…",
      reactions: ["Interesting tension.", "Well put."]
    },
    {
      ask: "Tell me about a tradition that has survived in the face of difficulties.",
      keywords: ["in the face of", "survive", "tradition", "language|festival"],
      minKeywords: 1,
      grammar: ["prep phrase"],
      minWords: 20,
      hint: "Try: The festival survived in the face of…",
      reactions: ["How resilient!", "Inspiring."]
    },
    {
      ask: "In terms of culture, what would you protect for future generations?",
      keywords: ["in terms of", "for the sake of", "future generations", "protect"],
      minKeywords: 1,
      grammar: ["prep phrase"],
      minWords: 20,
      hint: "Try: For the sake of future generations, I would protect…",
      reactions: ["Wonderful.", "Lovely answer."]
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
  vocab: ["heritage", "a World Heritage Site", "intangible heritage", "an artefact", "restitution", "repatriation", "preservation", "restoration", "looting", "colonial", "indigenous communities", "a custodian", "provenance", "cultural appropriation", "safeguard"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
