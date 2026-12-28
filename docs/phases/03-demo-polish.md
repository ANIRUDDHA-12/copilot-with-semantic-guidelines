# Phase 3: Demo polish

**Problem:** an outside script ran on every page, some screens were hard to use, and the README described things that did not work.

## What changed
1. **Outside feedback widget removed.** It loaded code from another website on every page and covered the Send button.
2. **Start-up message.** It floats below the top bar instead of pushing the chat box off the screen, and no longer mentions Render.
3. **Phone screens.** Sign out and Delete are now visible. Before, Sign out was hidden and Delete appeared only when a mouse was over it.
4. **Document list.** File names are no longer cut short, and it says "1 page", not "1 pages".
5. **Home page.** "Powered by LLaMA 3.1" was wrong and is gone.
6. **README rewritten.** It lists what works, what does not, and that passages go to Groq.

## Flow of a demo
1. The page opens. `ServerGuard` asks the backend if it is ready, and shows a message if it takes more than 2 seconds.
2. You register or sign in, and the dashboard opens.
3. You upload a PDF, and it appears in the document list.
4. You ask a question, then click a number to see the passage.
5. You delete the document and sign out.

## Read in this order
1. `app/layout.tsx`: wraps every page, so a script here runs everywhere. The widget line was here.
2. `components/ServerGuard/ServerGuard.tsx`: the floating message.
3. `app/dashboard/page.tsx`: `h-dvh` fits the visible part of a phone screen, and Sign out always shows.
4. `components/documents/DocumentCard.tsx`: `md:` rules apply only to wider screens, so Delete is hidden until hover only there.
5. `app/page.tsx`: the footer text.
6. `README.md`.

## Check questions
1. Why was the widget a privacy risk, even on a page that needs a login?
2. Why did one line in `app/layout.tsx` affect every page?
3. Why does the start-up message float instead of sitting at the top of the page?
4. Why was Delete impossible to find on a phone?
5. Why does the README say what does not work?

## Answers in simple words
Think of the app as an office, and your documents as papers on the desk.

1. **The widget.** It was like letting a stranger with a camera work in your office. The login checks who comes through the front door, but the stranger was already inside. The script could see everything on the screen, and its owner could change what it does at any time.
2. **One line, every page.** `layout.tsx` is the building, and each page is a room inside it. Whatever you put in the building is there in every room.
3. **The floating message.** It is like a sticky note on top of a page. The old message was like adding a new line at the top, which pushed the last line, the chat box, off the page.
4. **Delete on a phone.** The button showed only when a mouse pointed at it. A phone has no mouse, so there was no sign that it existed.
5. **An honest README.** If it claims guardrails and someone asks to see them, you lose their trust. Saying "not yet, it is phase 7" shows that you know your project.

## Known limits
- On a phone, the upload box is inside the menu (three lines), so a new user may not see it at once.
- While an answer is being written, its numbers show as plain text for a moment, then become buttons.
- The round "N" button at the bottom left is a Next.js developer tool. It covers part of the message box on a phone-sized screen, but only with `npm run dev`, not on the live site.
- The live site still loads the widget until this phase is pushed, merged and deployed.
- The layout was checked at desktop and phone width in one browser, not on a real phone.

## My explanation
_To be written by the owner at the end-to-end review._
