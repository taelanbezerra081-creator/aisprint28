# AI Sprint

Build a complete mobile-first web app called "AI Sprint — Your 28-Day AI Plan". It teaches complete beginners to use AI in real tasks, 5 minutes a day for 28 days. Language: English (US). Design: modern, friendly, premium feel, deep navy + vibrant teal/violet gradient accents, rounded cards, clear progress indicators. No income or earnings promises anywhere.

FUNNEL (public pages, in this exact order):
1. Landing page: headline "Learn AI in 28 days. 5 minutes a day.", subheadline "A personalized plan built around your goals, your job and your time.", CTA button "Start my plan" that starts the quiz. Small trust line: "No experience needed · Cancel anytime".
2. Quiz: 10 questions, ONE per screen, with a progress bar (Question X of 10) and a Back link. Questions and options:
Q1 "What is your main goal with AI?" options: Get better at my job / Grow my business / Create content / Use it in my personal life
Q2 "How would you describe your level today?" options: I have never used AI / I opened ChatGPT once or twice / I use it sometimes / I use it every week
Q3 "Which task takes most of your time?" options: Emails and writing / Spreadsheets and reports / Social media / Customer messages / Studying and learning
Q4 "How much time can you give per day?" options: 5 minutes / 10 minutes / 20+ minutes
Q5 "What holds you back the most?" options: I don't know where to start / I don't know what to ask / I have no time / I'm afraid of getting it wrong
Q6 "Which tools have you heard of?" options (multi-select): ChatGPT / Gemini / Canva AI / None of them
Q7 "What do you want to create first?" options: A polished text / An image / A short video / An organized plan
Q8 "How do you learn best?" options: Short step-by-step lessons / Practical examples / Small challenges / Reading guides
Q9 "When do you want to feel confident using AI?" options: In 1 week / In 28 days / No rush
Q10 "What is your first name?" (text input) then "And your email, so we can send your plan?" (email input)
Store answers in localStorage.
3. Analysis screen: animated checklist appearing one by one ("Analyzing your goals...", "Matching your track...", "Building your 28-day plan...") for about 3 seconds, then auto-advance.
4. Personalized result page: "[Name], your plan is ready: [Track name]". Track logic: if Q1=Get better at my job OR Q3=Spreadsheets and reports -> "AI for Work"; if Q1=Grow my business OR Q3=Customer messages -> "AI for Business"; if Q1=Create content OR Q7=A short video or An image -> "AI Creator"; otherwise -> "AI Foundations". Show: track name, 28 lessons, minutes per day from Q4, the first 3 lesson titles, and an estimated completion date (today + 28 days). CTA "See my plan" goes to the offer page.
5. Offer page (mini sales page): what you get (28 daily 5-minute lessons, a 2-minute challenge in every lesson, a personal prompt library, new lessons every week after day 28), how it works in 3 steps, then the pricing card: "Start today: $19.99 for your first 4 weeks. Then $39.99 every 4 weeks. Billed as a subscription — you will see the renewal price before you pay, and you can cancel in 2 clicks inside the app, anytime." CTA button "Start my 28 days" linking to "#" (checkout placeholder) AND a secondary demo button "Preview the app (demo)" that enters the app in demo mode so the funnel can be tested end to end.
6. Simple sign-in page (demo): email input + "Continue" button that stores the email in localStorage and enters the app. No real password.

THE APP (after demo sign-in, mobile app shell with bottom tab bar: Home, Lessons, Prompts, Account):
7. Home: greeting "Good morning, [Name]", today's lesson card (day number based on progress), streak counter (days completed), overall progress bar (X of 28), and a "Coming in the next weeks" roadmap list.
8. Lessons: list of all 28 lessons grouped by week, each with title, 5 min label, and completed check. Lessons unlock in order (lesson N unlocks when N-1 is completed; lesson 1 always open). The 28 lessons (title — one-line summary used as the lesson intro):
Week 1 Foundations: 1. What AI really is, in plain words — AI is a pattern machine that predicts helpful answers. 2. Your first prompt that actually works — Role + task + context + format. 3. The prompt formula — One formula for almost any request. 4. Fixing AI answers: iterate — Your first answer is a draft, not the final. 5. Summarize anything in seconds — Long text in, clear summary out. 6. Emails and messages with AI — Polite, clear, fast. 7. Challenge: your week on one page — Summarize your real week with AI.
Week 2 AI at Work: 8. Reports and meeting notes in minutes. 9. Spreadsheets explained by AI. 10. Presentations with AI. 11. Fast research with sources. 12. Organize ideas: maps and lists. 13. Templates you can reuse forever. 14. Challenge: automate one real task of yours.
Week 3 AI Creator: 15. Images with AI: the visual prompt. 16. Designs with Canva AI. 17. Short video scripts with AI. 18. Voice and narration with AI. 19. AI video: from scene to published. 20. Captions and automatic cuts. 21. Challenge: publish one piece of AI content.
Week 4 AI for Business and Beyond: 22. Customer replies with AI. 23. 30 days of content ideas. 24. Learn anything with AI as a tutor. 25. AI limits: what never to delegate. 26. Your personal prompt kit. 27. Your weekly AI workflow. 28. Final challenge: your next 90 days with AI.
9. Lesson screen: title, "5 min" badge, 3 short content sections (The idea / A practical example with a copyable example prompt in a code-style box with a Copy button / Your 2-minute challenge with a checkbox "I did it"), and a big "Mark as complete" button that saves progress and returns to Lessons with a small celebration state.
Generate real, useful short content for every lesson following its summary above (3 short paragraphs total per lesson is enough).
10. Prompts tab: a library of at least 12 ready-to-copy prompts grouped by category (Writing, Work, Content, Business), each with a Copy button.
11. Account tab: shows name, email, track, plan card ("AI Sprint — $19.99 first 4 weeks, then $39.99 every 4 weeks"), renewal transparency text, and a clearly visible "Cancel subscription" button that asks for confirmation and then shows status "Canceled — you keep access until the end of the current period" (demo behavior, stored in localStorage). Also a "Reset demo data" link.

Use localStorage for all state (quiz answers, user, progress, subscription status). Make it fully responsive and app-like on mobile. Do not add any earnings claims, fake testimonials, or fake user counts.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://aisprint28.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9c02ffa3-6a61-409c-ba15-6573ec3ec8e5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
