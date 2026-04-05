# Plan: User list search / filter

**Audience:** You (facilitator), not the candidate.  
**Skills tested:** Angular templates, state (signals or component fields), forms or controlled input, accessibility, list rendering.

## Objective

Candidates implement **client-side** filtering of the already-loaded users list—no new API endpoint required. You assess clarity of state, template correctness, and a11y.

## Current codebase anchors

- List: `users-page.component.html` (`@for (user of users(); track user.id)`).
- Data: `selectUsersList` from NgRx; loaded once via `loadUsers()` in `ngOnInit`.
- Do **not** require store changes unless you want a harder variant (see below).

## Before the session

1. Decide **scope**: search by `name` only (simplest), or `name` + `email` + `company.name`.
2. Decide **state location**:
   - **Default:** component signal or field + derived `filteredUsers` (computed signal or getter)—fastest to implement.
   - **Harder:** add `usersFeature` UI slice (`searchQuery`) in store + selector `selectFilteredUsers`—tests NgRx comfort.
3. Confirm `yarn start` and list still loads (no backend changes).

## Implementation options (for you, not the candidate)

**Easiest path for the repo:** add a search field above the grid in `users-page.component.html`, bind to a signal, use `computed()` to filter `users()` immutably (case-insensitive `includes`).

**Stretch for senior:** debounce input with `rxjs-interop` `toSignal` + `debounceTime`, or `linkedSignal` if you standardize on Angular 19+ patterns—discuss whether it is worth it for ~10 users.

## Candidate prompt (suggested wording)

> “Add a way to narrow the user list as I type. Match on [name / name and email / …]. Do not refetch users from the API for filtering.”

## Acceptance criteria

- List updates as query changes; empty query shows all users.
- **Accessibility:** associated `<label>` (visible or visually hidden), sensible `placeholder` (optional), no loss of keyboard use on cards.
- `@for` keeps a stable **`track`** (`user.id`).
- No redundant `loadUsers` dispatches caused by the search implementation.

## Rubric notes

- **Strong:** `computed` or pure filter function, handles `null`/`undefined` company safely.
- **Weak:** mutating the `users` array from the store; filtering in the template with heavy logic; no label.

## Variants

- **Clear button** and “no results” empty state.
- **Highlight** matching substring (tests DOM sanitization / `DomSanitizer` only if you want to go there—usually skip).

## Reset

Remove search UI and state from component (and store, if you added it).
