# Reviso

Interview revision in one place: over 950 questions across DSA, C, C++, OOP, Java, Python, JavaScript, SQL, MongoDB, operating systems, computer networks, system design, prompt engineering, puzzles, machine learning and deep learning. With flashcards, AI quizzes, spaced repetition and an AI mock interviewer.

I built this because before every interview I'd have ten tabs open (GFG, old notes, LeetCode discussions, my own docs) and still couldn't find the answer I wanted. Now everything I want to revise lives in Markdown files in this repo.

Live: https://reviso-gilt-three.vercel.app

## What it does

- Questions grouped into sections. Mark each one as known or "revisit later", or star it.
- Flashcards per section, with keyboard controls (space to flip, ←/→ to grade).
- **Quiz mode** in every section: the AI turns the section's own answers into multiple-choice questions, so the right option always matches the notes. For code (DSA, C, C++, Python, SQL) there's also **Spot the bug**: a real solution with one bug planted, and four candidate fixes. Every AI reply is checked before it's shown (exactly 4 distinct options, a valid answer, the code really changed, the "fix" quotes code that's actually there), and options are shuffled. Wrong answers go to the revisit list.
- Sprint mode: a shuffled deck across whichever sections I pick, optionally only the ones I got wrong or starred.
- Search across every question and answer (`/` or Ctrl+K).
- Puzzles section: the classic ones (25 horses, 2 eggs, burning ropes…) with a hint before the answer.
- Resume page: upload a PDF (read in the browser with pdf.js) or paste the text, then:
  - generate the questions an interviewer is likely to ask about it, and save the good ones as flashcards
  - do a mock interview based on the resume (project deep-dives, skills, behavioural)
  - get recruiter-style feedback and bullet rewrites (it uses [X%] placeholders instead of inventing numbers)
  - paste a job description and see the match, the gaps, and the questions to expect
- AI interview page:
  - **Mock interview**: the AI asks a question (from my notes or a new one), I type an answer, and it scores it out of 10 and asks a follow-up. Low scores get marked "revisit" automatically.
  - **Ask a doubt**: a plain chat for anything I'm stuck on.
- "Ask AI" on any question opens a side panel where the model already has that question and my notes as context.
- Countdown to the next interview on the home page.
- Works without an account: progress is kept in localStorage.
- With an account (optional):
  - **Email verification**: sign-up sends a 6-digit code. Only an HMAC of it is stored; it expires in 10 minutes, allows 5 tries, and new codes are limited to one a minute and five an hour. No session until the code is entered.
  - **Synced progress**: known / revisit / starred, the resume and saved resume questions follow you to any device. Changes carry a timestamp and the newest one wins, so two devices don't overwrite each other.
  - **Interview history and analytics**: every scored typed or voice answer is saved. The Progress page shows the average score per day (30 days), averages by section, the weakest questions, a day streak, a 12-week activity grid, and every past interview with its answers and feedback.
  - **Today's revision (spaced repetition)**: questions are scheduled with the SM-2 algorithm. "Revisit" is due now, "known" comes back in 3 days, interview scores feed in too. Remembering stretches the gap (1 day, 6 days, then × ease); forgetting resets it.
  - **My questions**: add, edit and delete your own questions; they appear inside their section with a "mine" label.
  - **My sections**: create sections for any subject and upload notes or study material (PDF, Markdown, text, or pasted). Turn a file into questions either from its `## ` headings or with the AI (answers come only from the notes; long files are read part by part). The files are kept with the section to re-read later.
  - **Private sections**: my projects and internship notes are not in the public site or this repo. Locally they live in `server/private/` (git-ignored) and are sent only to the owner's account (`OWNER_EMAIL`) after the email is verified with a code. Deploys with the Vercel CLI upload that folder (see `.vercelignore`) and bundle it with the API function (`vercel.json`), so the live site has them too, still only for the owner. Everyone else sees the normal sections.
  - **Shareable reports**: turn a mock interview into a public read-only link (optionally without your name or answers). It's a frozen copy, and you can delete the link.

## Stack

**Frontend:** React 18 + Vite, React Router, react-markdown (with remark-gfm and rehype-highlight), plain CSS, hand-made SVG charts.

**Backend:** Node.js + Express REST API (`/api/v1`), MongoDB with Mongoose, JWT auth in an httpOnly cookie, bcrypt password hashing, Zod request validation. It runs on Vercel as a serverless function next to the AI function (`api/chat.js`), which keeps the AI key on the server.

```
browser ──/api/chat──▶ AI function ──▶ Gemini / Groq / Claude / OpenAI-compatible
        ──/api/v1───▶ Express app ──▶ MongoDB Atlas
                       auth · progress · review (SM-2) · attempts + stats · questions · shares
```

| Route | What it does |
|---|---|
| `POST /auth/register`, `/auth/verify`, `/auth/resend`, `/auth/login`, `/auth/logout`, `GET /auth/me` | accounts: bcrypt, email OTP verification (Nodemailer), JWT cookie, login rate limit |
| `GET/PUT /progress`, `PUT /progress/resume` | sync status, stars and resume (last write wins) |
| `GET /review/today`, `POST /review/:qid` | due questions; grade a recall (SM-2) |
| `POST/GET /attempts`, `GET /attempts/stats`, `DELETE /attempts/session/:id` | interview history and dashboard numbers |
| `GET/POST/PUT/DELETE /questions` | your own questions |
| `POST/GET/DELETE /shares`, `GET /shares/:id` (public) | shareable reports |
| `GET/POST/PUT/DELETE /my-sections`, `POST/GET/DELETE /my-sections/:id/materials` | your own sections and uploaded notes |
| `POST /questions/bulk` | import many questions at once |
| `GET /private` | the owner's private sections (empty for everyone else) |

Collections: `users`, `progresses` (unique on user + question), `attempts`, `questions`, `shares`, with indexes on the fields each query filters by. Every query is scoped to the signed-in user.

## Running it

```bash
npm install
cp .env.example .env     # add an API key if you want the AI features
npm run dev              # http://localhost:5173
```

Everything except the AI features works without a key. Accounts also work locally with no setup: without `MONGODB_URI`, `npm run dev` stores them in `.reviso-dev-db.json` (git-ignored). The same routes run against MongoDB once the variable is set.

## AI setup

The easiest option is a free Gemini key from https://aistudio.google.com/apikey. Put it in `.env` as `GEMINI_API_KEY=...` locally, and add the same variable on Vercel (Settings → Environment Variables), then redeploy.

Other providers work too. Set whichever one you have:

| Variable | Notes |
|---|---|
| `GEMINI_API_KEY` | default model `gemini-flash-latest` |
| `GROQ_API_KEY` | default model `llama-3.3-70b-versatile` |
| `ANTHROPIC_API_KEY` | default model `claude-haiku-5-5` |
| `AI_API_KEY` + `AI_BASE_URL` | any OpenAI-compatible API; also set `AI_MODEL` |
| `AI_MODEL` | override the model |
| `ACCESS_CODE` | if set, visitors need this code to use the AI. Worth setting once the link is public. |

In dev, a small Vite plugin in `vite.config.js` runs `api/chat.js` as middleware, so `npm run dev` is enough. No need for `vercel dev`.

## Adding questions

Each section is a Markdown file in `src/content/`. A question looks like this:

````md
## What is a virtual function?
@difficulty: medium
@tags: oops, polymorphism
@important: true

A member function declared `virtual`, so a call through a base pointer
is resolved at runtime.

```cpp
struct Base { virtual void f(); };
```
````

- `## ` starts a new question.
- The `@` lines are optional. `@important: true` adds a "must know" tag. `@hint: ...` hides the answer behind a hint (used for puzzles).
- Everything after that is the answer, in normal Markdown (code blocks and tables work).

To add a section (say Kotlin), create `src/content/kotlin.md`. It shows up automatically. Add it to `src/sections.js` if you want a nicer name or a different order.

## Deploying

Push to GitHub, import the repo on [vercel.com/new](https://vercel.com/new), add `GEMINI_API_KEY` under Environment Variables, and deploy.

For accounts, also add:

1. `MONGODB_URI`: create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas), add a database user, allow access from anywhere (`0.0.0.0/0`, since Vercel's IPs change), then Connect → Drivers and copy the string. Put a database name in it, e.g. `...mongodb.net/reviso?retryWrites=true&w=majority`.
2. `JWT_SECRET`: any long random string (`openssl rand -hex 32`).
3. `SMTP_USER` and `SMTP_PASS` for the verification emails. With Gmail, turn on 2-step verification and create an [app password](https://myaccount.google.com/apppasswords). Locally you can skip this: the code is printed in the terminal and shown on the page.

Without them the site still works; sign-in just stays hidden. Vercel picks up Vite on its own. `vercel.json` sends every non-`/api` route to `index.html` so refreshing `/s/cpp` works.

## Layout

```
api/chat.js          serverless endpoint (GET = status, POST = chat)
api/_lib/llm.js      provider adapters and prompts
api/accounts.js      serverless entry for the accounts API (vercel.json rewrites /api/v1/* here)
server/app.js        Express app, auth gate, error handling
server/routes/       auth, progress, review, attempts, questions, shares
server/db/           MongoDB store (Mongoose models) and the local JSON dev store
server/otp.js        one-time codes; server/mail.js sends them
server/private/      my projects + internship, local only (git-ignored)
server/srs.js        SM-2 spaced repetition
server/stats.js      dashboard numbers
src/content/*.md     the public questions
src/sections.js      section names and order
src/site.js          footer name and links
src/lib/             markdown parser, data loading, progress store, AI client
src/components/      flashcards, chat, search, question list
src/pages/           home, section, sprint, starred, AI interview, resume,
                     login, progress, review, my questions, shared report
```

## Things I might add

- Rate limiting and caching for the AI calls (Redis / Upstash)
- Sign in with Google
- Weakest tags and topics, not just weakest questions
