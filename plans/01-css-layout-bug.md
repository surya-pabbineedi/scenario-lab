# Plan: CSS / layout bug (Sass or CSS)

**Audience:** You (facilitator), not the candidate.  
**Skills tested:** HTML structure, cascade, layout (flex/grid), debugging, Sass/CSS hygiene.

## Objective

Observe whether the candidate can localize a visual defect, explain the root cause, and fix it with a minimal, maintainable change—without restyling the entire app.

## Before the session

1. Pick **one** deliberate bug from the ideas below (or inject your own in the same files).
2. Commit or tag a **baseline** branch so you can reset between candidates.
3. Optionally prepare a one-sentence **expected root cause** for your own notes (not shared until debrief).

## Injection ideas (choose one)

Implement **one** of these in `src/app/features/users/components/users-page.component.css` (and only touch HTML if the fix truly requires it):

| Variant | What to break | Typical fix direction |
|--------|----------------|------------------------|
| A | Add `overflow: hidden` on a parent that clips `.tile:focus-visible` outline | Move overflow, use `outline-offset`, or adjust stacking |
| B | Set a fixed small `height` on `.drawer-inner` or posts section so long content is unusable | `max-height` + `overflow-y: auto` on the scroll container |
| C | Break `.post-body` truncation by overriding `max-width` or removing `min-width: 0` from grid ancestors | Restore `min-width: 0` chain or correct flex child shrinking |
| D | Drawer width: conflicting `width` / `min-width` causing horizontal scroll on narrow viewports | `box-sizing`, `max-width`, or Material drawer container constraints |

Keep the bug **obvious in the UI** so the candidate does not need backend or NgRx knowledge.

## Candidate prompt (suggested wording)

> “Something is wrong with the layout or styling on the users screen. Find it, fix it, and walk me through what was going wrong.”

Adjust if you want them to use devtools only, or to write the fix without running the app (not recommended).

## Acceptance criteria

- Visual issue is resolved in common viewport sizes (e.g. desktop and a narrow width).
- Candidate can articulate **why** the bug happened (parent overflow, flex min-width, wrong scroll container, etc.).
- Change set is localized; no unrelated refactors unless they justify them.

## Debrief prompts

- Would this regress if we added another nested flex container? Where would you document the rule?
- If this were component-scoped Sass, how would you avoid leaking globals?

## Reset

Revert `users-page.component.css` (and any HTML tweak) to baseline before the next candidate.
