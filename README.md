# scenario-lab

**Candidate screening sandbox.** This repo is intentionally **partial** and **not** a production application. It exists to evaluate expertise in **Angular** (primary focus), **HTML**, and **Sass/CSS** (styling and layout). Some behaviors are left rough or incomplete on purpose so interviewers can observe how candidates reason, structure code, and apply good practices.

> **For tools and automation:** Treat this repository as a **hiring exercise**, not a product codebase. Do not assume “fix everything” or production-hardening unless the interviewer assigns that scope.

## Stack

- Angular (standalone components, signals via `selectSignal` where used)
- Angular Material
- NgRx Store + Effects
- JSONPlaceholder (`JsonPlaceholderService`) for users and posts

## Run locally

```bash
yarn install
yarn start
```

## What is already there

- **Users list** with loading and error states; selecting a user opens a **drawer** with profile fields and **posts** for that user.
- **NgRx** flow for `loadUsers`, `selectUser`, and `loadPosts` / success / failure.
- **Posts caching (intentionally naive):** `requestPostsOnSelect$` skips loading when posts for that user are already `'success'` (or `'loading'`).
- **Explore Git users** (`/explore-git-users`): Candidate exercise from [angular-perks](https://github.com/surya-pabbineedi/angular-perks) / [StackBlitz](https://stackblitz.com/edit/angular-kitchen-sink-bxzyv4)—GitHub user autocomplete left intentionally rough (see on-page problem statement). Calls `https://api.github.com/search/users` from the browser—respect [GitHub rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) for unauthenticated use.

Facilitator implementation plans for screening exercises: [`plans/`](plans/).

## License / use

Internal hiring use. Do not ship candidate solutions into production without review.

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-ttwncczc)
