# Plan: Race conditions — rapid user switching and posts

**Audience:** You (facilitator), not the candidate.  
**Skills tested:** RxJS (`switchMap`, cancellation), NgRx effect ordering, mental model of keyed state vs UI timing.

## Objective

Candidates explain and harden behavior when the user **clicks several user cards quickly** while posts are loading. You care about correct **data** for the **selected** user and clear reasoning about in-flight HTTP.

## Current behavior (ground truth)

- `loadPosts$` uses `switchMap` on `loadPosts`: a new `loadPosts` **unsubscribes** from the previous inner observable, which typically **cancels** the in-flight HTTP request (Angular `HttpClient`).
- State is **keyed by `userId`** (`postsByUserId`, `postsStatusByUserId`), so a late success for user A should not overwrite user B’s entry—**if** the implementation always dispatches success with the correct `userId` from the stream (it does today).

So the “bug” for this exercise may be **latent** or **introduced by you**—see below.

## Option 1 — Discussion-only (no code change from you)

Ask the candidate to trace what happens when:

1. User selects A, then B quickly.
2. Whether user A’s response could apply to user B’s UI (and why not, given current selectors).

**Strong answer:** references `switchMap` cancellation, keyed reducer updates, and `selectPostsForSelectedUser` coupling selection to the right slice.

## Option 2 — Introduce a footgun (advanced)

Temporarily replace `switchMap` with `mergeMap` in `loadPosts$` (facilitator-only branch) so **out-of-order** responses can arrive. Candidate must restore cancellation or guard success with **latest `userId`** (e.g. `switchMap`, or `concatMap` + takeLatest pattern, or filter in `map` using a closure variable—prefer idiomatic `switchMap`).

**Warning:** revert immediately after the session; do not merge this broken version to `main`.

## Option 3 — UI-level flicker

Add a requirement: while **selected** user is B, never show A’s posts **even for a frame**—may push candidate toward:

- Ensuring `selectedUserId` and posts section are consistent (sometimes `async` pipe ordering discussion).
- Or clearing posts UI on selection until load completes (product tradeoff).

## Candidate prompt (suggested wording)

> “If I click multiple users quickly while posts are loading, walk me through what happens to the HTTP requests and the store. Then change the code if anything is unsafe or confusing, and explain your choice of RxJS operator.”

## Acceptance criteria

- Correct use of **latest-wins** semantics for loads tied to selection (`switchMap` is the default right answer for `loadPosts$`).
- If you used Option 2, out-of-order responses cannot corrupt another user’s slice or visible posts.
- Candidate can compare **`switchMap` vs `exhaustMap` vs `concatMap`** for this UX in debrief.

## Debrief prompts

- Should we cancel loads when the drawer closes? Should we still cache the result?
- How does this differ from a single `forkJoin` for a fixed set of users?

## Reset

Restore `users.effects.ts` to `switchMap`; remove any experimental operators or UI hacks.
