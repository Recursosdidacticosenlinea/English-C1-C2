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
    "Hi, I'm Clara! Today we're talking about formal emails and letters: requests and complaints.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Who was the last formal email you wrote to, and what was it about?",
      keywords: ["email|letter", "request|complaint", "university|bank|company|employer"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 18,
      hint: "Tell me: I was applying for… so I wrote to…",
      reactions: ["Very useful practice.", "Formal emails matter!"]
    },
    {
      ask: "Say how you would start a formal email to the university about an error in your fees.",
      keywords: ["I am writing", "with regard to|regarding", "dear"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 15,
      hint: "Start: Dear Sir or Madam, I am writing with regard to…",
      reactions: ["Perfect opening!", "Very professional."]
    },
    {
      ask: "Now make a polite request in the same email.",
      keywords: ["grateful", "appreciate", "could you"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 15,
      hint: "Try: I would be grateful if you could…",
      reactions: ["Excellent.", "Clear and polite."]
    },
    {
      ask: "Complain firmly but politely about a delayed delivery.",
      keywords: ["dissatisfaction|disappointed", "insist", "delay|delayed", "refund"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 18,
      hint: "Try: I wish to express my dissatisfaction with… I must insist that…",
      reactions: ["Firm and polite!", "Well done."]
    },
    {
      ask: "When do you use Yours faithfully and when Yours sincerely?",
      keywords: ["yours faithfully", "yours sincerely", "dear sir or madam", "name"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 18,
      hint: "Explain: You use Yours faithfully when… because…",
      reactions: ["Exactly right!", "Perfect."]
    },
    {
      ask: "How would you mention an attachment and offer more information?",
      keywords: ["please find attached", "further information", "do not hesitate|don't hesitate"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 15,
      hint: "Try: Please find attached… Should you require any further information,…",
      reactions: ["Spot on.", "Very professional."]
    },
    {
      ask: "Why do you think formal emails are still important in the age of chat apps?",
      keywords: ["formal", "professional", "impression", "record"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: They're important because…",
      reactions: ["Good point.", "I agree."]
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
  vocab: ["I am writing with regard to", "I am writing to enquire about", "Further to our conversation", "Please find attached", "I would be grateful if you could", "I would appreciate it if", "at your earliest convenience", "I regret to say that", "I must insist that", "Should you require any further information", "I look forward to hearing from you", "Yours faithfully", "Yours sincerely", "Kind regards", "Thank you in advance for your assistance"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
