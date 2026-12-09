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
                "because"  giving reasons (because…)
                "chairing" chairing a meeting (Let's move on, What's your take…)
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
    "Hi, I'm Clara! Today we're talking about chairing meetings and managing discussions.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "You're chairing a meeting. How do you open it?",
      keywords: ["let's get started", "agenda", "aim", "today"],
      minKeywords: 1,
      grammar: ["chairing"],
      minWords: 15,
      hint: "Try: Right, let's get started. The aim of today's meeting is…",
      reactions: ["Great opening!", "Very professional."]
    },
    {
      ask: "Someone hasn't spoken yet. Bring them in.",
      keywords: ["what's your take|what is your take", "we haven't heard from you", "how do you feel"],
      minKeywords: 1,
      grammar: ["chairing"],
      minWords: 12,
      hint: "Try: Ana, we haven't heard from you yet. What's your take on this?",
      reactions: ["Nicely inclusive.", "Good chairing."]
    },
    {
      ask: "Someone keeps interrupting. Deal with it politely.",
      keywords: ["could we let", "hold that thought", "finish"],
      minKeywords: 1,
      grammar: ["chairing"],
      minWords: 12,
      hint: "Try: Could we let Marcos finish first? Hold that thought.",
      reactions: ["Firm but polite.", "Well handled."]
    },
    {
      ask: "The discussion goes off on a tangent. Bring it back.",
      keywords: ["get back", "main point", "go off on a tangent", "outside the scope"],
      minKeywords: 1,
      grammar: ["chairing"],
      minWords: 12,
      hint: "Try: Let's get back to the main point.",
      reactions: ["Back on track!", "Good control."]
    },
    {
      ask: "Summarize the decisions and give an action point with a deadline.",
      keywords: ["to recap", "action point", "by friday|by monday|by the end of", "agreed"],
      minKeywords: 1,
      grammar: ["chairing"],
      minWords: 18,
      hint: "Try: So, to recap, we've agreed to… Could you… by Friday?",
      reactions: ["Crystal clear.", "Perfect summary."]
    },
    {
      ask: "What makes a meeting frustrating for you?",
      keywords: ["agenda", "minutes", "off on a tangent", "too long|no decision"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Explain: Meetings are frustrating when… because…",
      reactions: ["So true.", "I couldn't agree more."]
    },
    {
      ask: "Close the meeting.",
      keywords: ["leave it there", "thanks everyone|thank you everyone", "next meeting|next week"],
      minKeywords: 1,
      grammar: ["chairing"],
      minWords: 12,
      hint: "Try: Let's leave it there for today. Thanks, everyone.",
      reactions: ["Well chaired!", "Great meeting."]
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
  vocab: ["the agenda", "the chair", "minutes", "an action point", "any other business", "reach a consensus", "a show of hands", "table a proposal", "go off on a tangent", "a pilot", "follow up on", "a deadline", "kick off", "wrap up", "hold the floor"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
