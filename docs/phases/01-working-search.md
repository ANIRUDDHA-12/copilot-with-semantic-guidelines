# Phase 1: Working search

**Problem:** new questions failed, and PDF uploads failed.
**Commit:** `ffd6b28` on `fix/document-search`

## Flow
1. The chat screen sends the question to `POST /api/chat`.
2. The backend checks the login token and the rate limit.
3. The `agent` step sends the question to the AI, together with the list of tools it may use.
4. The AI replies "call `search` with these keywords".
5. The `tools` step turns the keywords into a vector and searches only this user's passages in Postgres.
6. The passages go back to the `agent` step, and the AI writes the answer.
7. The answer is streamed to the screen piece by piece.

## Read in this order
1. `src/graph/index.ts`: `bindTools` tells the AI that the search tool exists. Without it, Groq rejected the request.
2. `src/workers/pdfWorker.ts`: the PDF is passed as a `Uint8Array`, because the parser fails on a Node `Buffer`.
3. `src/middleware/routes/chat.ts`: the shared cache is off, because it could show one user's answer to another.
4. `src/tools/webSearchTools.ts`: web search is off by default, because it sends queries to an outside service.
5. `lib/useSSEStream.ts`: errors are shown instead of a silent failure.

## Check questions
1. What happens between the AI asking for a search and the answer appearing?
2. Why does the graph loop from `tools` back to `agent`?
3. What stops user B from finding user A's documents?
4. What is Redis used for here, and what is it not used for?

## Answers in simple words
Think of an open-book exam: your PDFs are the book, and the AI is the student.

1. **From search to answer.** The AI says which keywords to look up. The app turns them into a list of numbers that stands for their meaning, finds the closest passages in the database, and gives them to the AI. The AI then writes the answer from them.
2. **Why the graph loops back.** `tools` only finds the pages. It cannot write. The passages must go back to `agent`, which reads them and answers.
3. **What stops user B seeing user A's documents.** The login token says who is asking, and the search looks only at that user's passages. The user id comes from the token, not from the AI or the question, so nobody can ask their way into another account.
4. **What Redis is for.** It is the waiting line for uploaded PDFs, so a big file is processed in the background. It does not store answers. The answer cache is a separate Postgres table, and it is off.

## My explanation
_To be written by the owner at the end-to-end review._
