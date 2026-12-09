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
                "because"    giving reasons (because…)
                "certainty"  degrees of certainty (bound to, may well…)
                "opinion"    giving your opinion
                "past modal" past modals (must have, should have…)
                "plan"       a plan (going to / will / trying to)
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
    "Hi, I'm Clara! Today we're talking about first impressions: how we judge people, and how often we get it wrong.",
    "I'll ask you seven questions. Give me a full answer each time, about three or four sentences. Ready? Let's begin."
  ],
  questions: [
    {
      ask: "Think of someone you met recently. What was your first impression of them, and why?",
      keywords: ["first impression", "come across as", "give the impression", "body language", "approachable|standoffish|self assured|unassuming"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 20,
      hint: "Tell me why. Use because: He came across as very confident because…",
      reactions: ["Interesting first impression!", "Body language says so much, doesn't it?"]
    },
    {
      ask: "Tell me about a time a first impression was completely wrong. Why might you have misjudged the person?",
      keywords: ["first impression", "misleading", "jump to conclusions", "snap judgment|snap judgement", "take someone at face value"],
      minKeywords: 1,
      grammar: ["past modal"],
      minWords: 20,
      hint: "Speculate about the past: I must have been nervous… / She might have been having a bad day…",
      reactions: ["That happens to all of us!", "A good lesson about snap judgments."]
    },
    {
      ask: "Look around you right now, or think of your street. Speculate about one person you can see: who must they be, and what might they be doing?",
      keywords: ["must be", "might be|may be|could be", "probably|presumably"],
      minKeywords: 1,
      grammar: ["certainty"],
      minWords: 20,
      hint: "Use deduction: He must be a student. He might well be waiting for a friend…",
      reactions: ["Great detective work!", "You'd make a good detective."]
    },
    {
      ask: "Do you think interviewers are bound to be influenced by the halo effect? Why or why not?",
      keywords: ["halo effect", "interview|interviewer", "attractive|well dressed", "judge|judgment|judgement"],
      minKeywords: 1,
      grammar: ["certainty"],
      minWords: 20,
      hint: "Say how likely it is: They're bound to be influenced… / There's every chance that…",
      reactions: ["Good point!", "That's a very realistic view."]
    },
    {
      ask: "Imagine you arrive late to an important meeting. What must the others be thinking, and what could you have done differently?",
      keywords: ["late", "impression", "apologize|apologise", "body language"],
      minKeywords: 1,
      grammar: ["past modal"],
      minWords: 20,
      hint: "Use modals: They must be thinking… / I should have left earlier…",
      reactions: ["Ouch, I know that feeling!", "Good self-reflection."]
    },
    {
      ask: "Do you trust your gut feeling about people? Give an example.",
      keywords: ["gut feeling", "first impression", "trust", "size someone up"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 20,
      hint: "Give your opinion and an example: Personally, I trust my gut feeling because once…",
      reactions: ["Interesting example!", "Your instincts sound reliable."]
    },
    {
      ask: "What advice would you give someone who wants to make a good first impression in a job interview?",
      keywords: ["first impression", "body language", "eye contact", "self assured|confident", "come across as"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 20,
      hint: "Give advice: You should try to… / It's a good idea to…",
      reactions: ["Excellent advice.", "That's very practical."]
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
  vocab: ["first impression", "come across as", "give the impression", "jump to conclusions", "take someone at face value", "size someone up", "snap judgment|snap judgement", "gut feeling", "body language", "self assured", "standoffish", "approachable", "unassuming", "halo effect", "misleading"],
  goodbye: "That's all from me. Thank you for such a thoughtful conversation! Look at your results below, then download your conversation and send it to your adviser."
};
