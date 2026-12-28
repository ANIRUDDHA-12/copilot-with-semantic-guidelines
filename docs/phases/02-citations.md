# Phase 2: Citations

**Problem:** answers gave no way to check where a fact came from.

## Flow
1. `chat.ts` creates an empty `sources` list for this one question and passes it to the graph.
2. The search tool finds passages, gives each a number, and adds it to `sources`.
3. The AI sees `[1] Document: travel.pdf ...` and is told to cite those numbers.
4. The answer streams to the screen with its citation numbers.
5. When it finishes, `citedSources()` keeps only the passages the answer really cited.
6. The backend sends those passages, then `[DONE]`.
7. The screen turns each number into a button that opens the passage.

## Fixes added after testing a real PDF
**Endless searching.** When the PDF did not contain the answer, the AI kept rewording its search until it hit Groq's limit.
1. `callModel` in `src/graph/index.ts` counts the searches already done for this question.
2. After 2 searches, `answerFromResults` sends the question and the results without the search tool.
3. The AI can now only answer, or say it cannot find the answer.

**Start-up error and stuck banner.** `ServerGuard.tsx` checked the backend once and hid the banner only on failure. It now checks again every 3 seconds and hides the banner when the backend answers.

## Read in this order
1. `lib/citations.ts`: the `Source` shape and the two helper functions.
2. `src/tools/retrieverTool.ts`: numbers the passages. The same passage found twice keeps its number.
3. `src/graph/index.ts`: prompt rule 4, `MAX_SEARCHES` and `answerFromResults`.
4. `src/middleware/routes/chat.ts`: creates the list, and sends the cited sources.
5. `lib/useSSEStream.ts` and `stores/useChatStore.ts`: receive the sources and save them with the message.
6. `components/chat/MessageBubble.tsx` and `SourceList.tsx`: the buttons and the passage.
7. `components/ServerGuard/ServerGuard.tsx`: the repeated check.

## Check questions
1. Why is the `sources` list created for each question instead of once for the whole server?
2. The AI writes `[9]` but only 3 passages exist. What happens?
3. Why are the sources sent before `[DONE]` and not after?
4. Does a citation prove that the answer is correct?
5. Why does the last step remove the search tool instead of only telling the AI to stop?

## Answers in simple words
Think of an open-book exam: your PDF is the book, and the AI is the student.

1. **A new `sources` list for each question.** It is like a fresh sheet of rough paper. If the whole server shared one sheet, `[1]` could open a passage from another person's private document.
2. **An invented `[9]`.** The app looks for passage 9, does not find it, and leaves `[9]` as plain text. It does not become a button, and no source is shown for it.
3. **Sources before `[DONE]`.** `[DONE]` is like saying "bye" on a phone call. Anything sent after it would be missed. Sources also cannot go first, because the app knows what was cited only when the answer is complete.
4. **A citation is not proof.** It shows where the AI says the fact came from. The AI can still misread that passage. Citations let a person check quickly.
5. **Removing the search tool.** Telling the AI to stop is a request it may ignore. Removing the tool is a rule the code enforces, like putting the sweets away instead of asking a child not to eat them.

## Known limits
- Shows passage numbers, not page numbers.
- Tested with one real 11-page PDF and small made-up ones. Scanned and very long PDFs are not tested.
- A question that needs more than 2 searches may get a partial answer.
- Groq allows 8,000 tokens per minute, so questions asked close together can be slow.
- The cache does not save sources yet, so it must stay off until phase 6.

## My explanation
_To be written by the owner at the end-to-end review._
