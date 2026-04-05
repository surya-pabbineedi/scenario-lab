# Plan: Posts loading — cache behavior and “always fresh”

**Audience:** You (facilitator), not the candidate.  
**Skills tested:** NgRx effects, reducers, action design, UX for loading and errors, intentional caching.

## Objective

Candidates improve **when** posts load and **how** the UI reflects cache vs network, given today’s naive rule: posts are not re-fetched if status is already `'success'` or `'loading'` (`requestPostsOnSelect$` in `users.effects.ts`).

## Current behavior (ground truth)

- `selectUser` → `requestPostsOnSelect$` → may emit `loadPosts({ userId })`.
- Filter: `status !== 'loading' && status !== 'success'` for that `userId`.
- `loadPosts$` → HTTP → `loadPostsSuccess` / `loadPostsFailure` keyed by `userId`.

## Choose one track for the exercise

### Track A — Explicit refresh (recommended)

**You implement nothing beforehand.** Candidate adds:

- A **“Refresh posts”** button (or icon) in the drawer posts section when a user is selected.
- A new action, e.g. `refreshPosts({ userId })`, that **always** dispatches a load path that bypasses the “already success” guard, **or** they adjust the effect so refresh is a separate code path.
- UX: decide whether to show **stale posts** while refreshing vs skeleton—candidate should justify.

**Facilitator prep:** Agree on whether `loadPosts` is reused or a dedicated `forceLoadPosts` action is preferred (both are valid; discuss duplication vs clarity).

### Track B — Simplify policy

Candidate refactors so **every** `selectUser` triggers a fetch (remove cache guard), and optionally trims unused state. Tests understanding of tradeoffs (network chatter vs simple mental model).

### Track C — Stale-while-revalidate (senior)

Candidate keeps cache but refetches in background on select; UI shows cached data with a subtle loading indicator. Higher effort—time-box clearly.

## Candidate prompt (examples)

- Track A: “Users should see cached posts, but be able to reload from the server without picking another user.”
- Track B: “We always want fresh posts when a user is selected; simplify the effects and state if needed.”

## Acceptance criteria

- No regression: first-time select still loads posts; errors still surface per user.
- Refresh or refetch path is **explicit** in code (action names / effect flow readable in review).
- Loading and error states remain coherent (no stuck `'loading'` after failure unless justified and handled).

## Debrief prompts

- When would you invalidate cache globally (logout, tenant switch)?
- How would you test the effect (marble tests, `provideMockActions`, integration)?

## Reset

Restore `users.effects.ts`, actions, reducer, and template to baseline.
