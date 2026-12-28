# Aegis: ask questions about your PDFs

Upload PDFs, ask a question, and get a short answer with numbered sources. Click a number to read the passage the answer came from.

**Current state:** search, answers and sources work. The AI model is still hosted by Groq, so **the matching passages and the question are sent to Groq**. Do not upload confidential files yet. Running a private model is phase 8 of the [plan](docs/PLAN.md).

## What works today
* Register, sign in, upload PDFs (up to 50 MB) and delete them.
* Each user's searches cover only their own documents.
* Hybrid search: matches both the meaning and the exact words.
* Answers with sources, streamed to the screen.
* "I cannot find the answer" when the documents do not contain it. At most 2 searches per question.
* Rate limit: 5 questions at once, then one more every 10 seconds.

## What does not work yet
* **Chat memory:** each question is answered on its own.
* **Guardrails:** some code exists in `src/graph/nodes`, but the app does not use it.
* **Answer cache:** off by default, because it was shared between users. Keep it off until phase 6.
* **Scanned PDFs:** pages that are only images have no text to read.

## Technology
* **Frontend:** Next.js, React, Zustand
* **Backend:** Node.js, Express, TypeScript
* **AI:** LangGraph and LangChain, with `openai/gpt-oss-120b` on Groq
* **Search:** Postgres with `pgvector` (Neon)
* **Embeddings:** `all-MiniLM-L6-v2`, run inside the backend with `@xenova/transformers`
* **Upload queue:** BullMQ on Redis
* **Sign-in:** JWT

## How it works
1. **Upload:** the PDF goes into a queue. A worker reads the text, splits it into passages of about 1,000 characters, turns each into a vector, and saves them in Postgres.
2. **Search:** the AI picks keywords. The `match_documents_hybrid` function in Postgres combines keyword and meaning matches (Reciprocal Rank Fusion) and returns up to 5 passages.
3. **Answer:** the AI answers from those passages and cites their numbers. The backend then sends the cited passages to the screen.

## Run it on your computer
You need Node.js, a Postgres database with `pgvector`, a Redis server and a Groq API key.

Create a `.env` file in the project folder. It is ignored by git, so never commit it.

| Name | Needed | Used for |
|---|---|---|
| `DATABASE_URL` | Yes | Postgres |
| `REDIS_URL` | Yes | Upload queue |
| `GROQ_API_KEY` | Yes | AI model |
| `JWT_SECRET` | Yes | Sign-in tokens |
| `NEXT_PUBLIC_API_URL` | No | Backend address, `http://localhost:5000` by default |
| `ENABLE_WEB_SEARCH` | No | `true` lets the AI search the web with Tavily (also needs `TAVILY_API_KEY`). This sends queries outside |

```
npm install
npm run dev
```

Open http://localhost:3000. The backend runs on port 5000 and can take about 15 seconds to start.

**Warning:** `src/db/init.ts` creates the tables, but it deletes existing ones first. Run it only on an empty database.

## API
All routes except register, login and health need the header `Authorization: Bearer <token>`.

| Route | What it does |
|---|---|
| `POST /api/auth/register` | Creates a user from `email` and `password` |
| `POST /api/auth/login` | Returns a `token` |
| `POST /api/upload/pdf` | Uploads the form field `document`, returns `202` and a `jobId` |
| `GET /api/upload/status/:jobId` | Upload progress |
| `GET /api/documents` | Lists your documents |
| `DELETE /api/documents/:id` | Deletes a document and its passages |
| `POST /api/chat` | Takes `{ "message": "..." }`, streams `token` events, then `sources`, then `[DONE]` |
| `GET /api/health` | Shows that the backend is running |

## Project guides
Each phase is explained in simple words in [docs/phases](docs/phases).
