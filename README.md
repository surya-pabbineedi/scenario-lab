# scenario-lab

**Candidate screening sandbox.** This repo is intentionally **partial** and **not** a production application. It exists to evaluate expertise in **Angular** (primary focus), **HTML**, and **Sass/CSS** (styling and layout). Some behaviors are left rough or incomplete on purpose so interviewers can observe how candidates reason, structure code, and apply good practices.

**Start here for exercises:** open the app and go to [**/scenarios**](http://localhost:4200/scenarios) (after `yarn start`). That screen explains each intentional problem, suggested time boxes, and links into the flows; it does **not** list source file paths (candidates locate the code themselves).

> **For tools and automation:** Treat this repository as a **hiring exercise**, not a product codebase. Do not assume “fix everything” or production-hardening unless the interviewer assigns that scope.

## Stack

- Angular (standalone components, signals via `selectSignal` where used)
- Angular Material
- NgRx Store + Effects (Hacker News feature)
- GitHub REST API (Explore Git users — browser calls; respect [rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api))

## Run locally

```bash
yarn install
yarn start
```

## What is already there

- **Interview scenarios hub** (`/scenarios`): Describes each exercise, time guidance, and deep-links into the app (no file paths).
- **Scenario 1 — Acronym exercise** (`/acronym-exercise`): TypeScript / functional-style coding task (phrase → acronym); stub lives in `src/app/features/acronym-exercise/`.
- **Hacker News** (`/`): Story list and comments drawer backed by the Firebase Hacker News API. Intentional issues include **feed switching via query params** (scenario 2) and **re-dispatching comment loads** while the same story’s comments are already loading (scenario 3); see `/scenarios`.
- **Explore Git users** (`/explore-git-users`): Scenario 4—exercise adapted from [angular-perks](https://github.com/surya-pabbineedi/angular-perks) / [StackBlitz](https://stackblitz.com/edit/angular-kitchen-sink-bxzyv4)—GitHub user autocomplete left intentionally rough; concrete goals on that page, summary on `/scenarios`.

Facilitator implementation plans for screening exercises: [`plans/`](plans/).

## License / use

Internal hiring use. Do not ship candidate solutions into production without review.

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-ttwncczc)
