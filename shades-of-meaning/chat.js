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
                "concession"      concession (although, despite, albeit, much as…)
                "contrast"        contrast linkers (whereas, nevertheless…)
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
    "Hi, I'm Clara! Today we're talking about shades of meaning: words that mean the same but feel different.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Describe someone you admire using words with positive connotations.",
      keywords: ["determined|tenacious", "thrifty|prudent", "frank", "assertive|confident", "inquisitive|curious"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Try: She's incredibly determined and frank because…",
      reactions: ["What a lovely portrait!", "Beautifully chosen words."]
    },
    {
      ask: "Now describe the same person as their worst critic would.",
      keywords: ["stubborn|obstinate", "stingy|mean", "blunt", "pushy|arrogant", "nosy"],
      minKeywords: 1,
      grammar: ["contrast"],
      minWords: 25,
      hint: "Contrast: Whereas I'd call her determined, a critic would say she's stubborn…",
      reactions: ["Ha! Same person, different story.", "Perfect contrast."]
    },
    {
      ask: "Why can the word skinny be offensive while slim is a compliment?",
      keywords: ["skinny", "slim|slender", "connotation", "negative|positive"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: Skinny has a negative connotation because…",
      reactions: ["Exactly.", "Very precise."]
    },
    {
      ask: "Think of a news report. How can a journalist take sides just by choosing crowd or mob?",
      keywords: ["crowd", "mob", "loaded|bias|biased", "journalist|news"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 25,
      hint: "Explain: Calling them a mob suggests… because…",
      reactions: ["Sharp analysis.", "Words matter!"]
    },
    {
      ask: "Tell me about a time you were furious, or merely annoyed. Choose the exact word.",
      keywords: ["annoyed|irritated", "furious|livid|incensed", "exasperated"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 25,
      hint: "Tell me: I was waiting for… and I was absolutely livid when…",
      reactions: ["Livid is the right word!", "I'd be furious too."]
    },
    {
      ask: "Companies say they let people go; unions say they axed jobs. Which do you prefer, and why?",
      keywords: ["let go", "axe|axed", "fire|fired|sack|sacked", "euphemism"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 25,
      hint: "Give your view: Personally, I prefer… because euphemisms…",
      reactions: ["Interesting view!", "Very thoughtful."]
    },
    {
      ask: "Is it ever right to use euphemisms? Give an example.",
      keywords: ["euphemism", "pass away", "polite|kind", "hide|soften"],
      minKeywords: 1,
      grammar: ["concession"],
      minWords: 25,
      hint: "Try: Although euphemisms can hide the truth, they…",
      reactions: ["A nuanced answer.", "Good example."]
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
  vocab: ["thrifty|stingy", "determined|stubborn", "confident|arrogant", "slim|skinny", "curious|nosy", "frank|blunt", "youthful|childish", "relaxed|lazy", "assertive|pushy", "unconventional|weird", "inexpensive|cheap", "a smell|an aroma|a stench", "a crowd|a mob", "a regime|a government", "let go|fired|sacked"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
