# Code review roster — facilitator notes (what’s wrong)

This document is for **interviewers and facilitators**. It lists intentional problems in the team roster feature (`/code-review-roster`) so you can steer discussion and compare against a strong senior answer.

---

## Subscriptions and teardown

- **`HttpClient.get(...).subscribe(...)`** is not tied to destroy. The Observable usually **completes** after one response, so it is not an infinite subscription leak—but **in-flight** responses can still run handlers after navigation; overlapping requests can still produce **stale** UI. Strong answers mention **`takeUntilDestroyed`**, **`switchMap`**, or **`async` pipe** / **`resource()`** for cancellation and sequencing, not “Angular unsubscribes for me.”
- **`fromEvent(globalThis, 'resize').subscribe(...)`** never unsubscribes. The listener stays on `window` after the user leaves the route, so work and references can leak until refresh.
- **`setInterval`** for periodic refresh is never cleared in **`ngOnDestroy`** (the hook is empty). Intervals keep firing and calling **`fetchUsers`** after navigation.
- **`OnDestroy` is implemented** but unused for cleanup, which is misleading and easy to miss in review.

---

## HTTP behavior and races

- **No request cancellation or deduplication.** Rapid **Reload** clicks or interval + manual reload can overlap; a **slower** response can finish **after** a **newer** one and overwrite **`rows`** (stale result wins).
- **`busy` / spinner** only reflects “a request started with `showSpinner`,” not in-flight count; overlapping requests can clear **`busy`** early or leave odd UX.
- **Hard-coded URL** in the component instead of config, environment, or an injectable API client—hard to test and swap.

---

## Change detection and list rendering

- **`rowsForView()`** and **`managerNames()`** are called from the template. They run on **every** change detection cycle, not only when **`rows`** or **`q`** change—unnecessary allocations (e.g. **`filter`** creates new arrays) and work at scale.
- **`@for (...; track u)`** uses **object identity** as the track key. When the collection is replaced (new HTTP payload) or reconciled across CD, Angular can emit **dev-mode warnings** and reconciliation is weaker than tracking a **stable primitive** (e.g. **`u.id`**). Poor track choice also hurts DOM reuse and animations.

---

## Typing and domain modeling

- Widespread **`any`** on API payloads, **`rows`**, and callbacks. No shared **`User`** (or similar) interface, no validation of JSON shape from **`localStorage`**, so refactors and bugs hide until runtime.
- **`managerNames`** encodes a fake “manager” rule via **`company.bs.includes('synerg')`**—opaque, untested domain logic living in the component.

---

## Mutability and data integrity

- **`this.rows.sort(...)`** mutates the array **in place** right after assignment. That mutates the array reference returned from **`HttpClient`** and anything else holding that reference; immutability-friendly code would sort a **copy**.

---

## Storage and errors

- **`localStorage.setItem`** is unchecked (quota, private mode, SSR). Failures are silent from the user’s perspective.
- **`loadFromCache`**: **`JSON.parse`** with **`as any[]`**—no runtime validation; corrupted or hostile data can break the template (**`u.company.name`** assumes shape).
- Empty **`catch`** swallows errors; no logging or user feedback for bad cache data.

---

## User-facing errors and logging

- **`console.log`** for HTTP failure is not a product-grade error path; **`err`** is surfaced generically (“see console”) instead of actionable messaging, retry, or correlation id.
- **`Something went wrong (see console)`** couples UX to dev tooling.

---

## Template and forms

- **`[value]="q"`** plus **`(input)="q = $any($event.target).value"`** bypasses **`NgModel` / signal forms**, uses **`$any`**, and is brittle compared to **`ngModel`**, **`formControl`**, or **`(input)`** with a typed target guard.
- Filter is **case-sensitive** substring only (**`indexOf`**); no normalization, debouncing, or accessibility hints beyond Material defaults.

---

## HTML semantics and accessibility

- **Primary actions are `<div>` elements** with **`(click)`** and visual button styling (**`.btn-primary` / `.btn-outline`**), not **`<button>`**. They are not keyboard-focusable by default, do not participate as native controls with **Enter/Space**, and lack **`role="button"`** / **`tabindex="0"`** unless added—bad for assistive tech and power users.
- **Person name** is a **`<div>`** inside **`li`** where inline phrasing content (**`<span>`** or headings) would match semantics better for some screen-reader flows (minor compared to fake buttons).
- Loading and error states are partial: spinner region could use **`aria-busy`** / live region patterns depending on how strict you want the bar.

---

## CSS and theming

- **`ViewEncapsulation.None`** on the component: this stylesheet is injected **without** emulated encapsulation. A bare **`p { … }`** rule at the bottom applies to **every** **`<p>`** in the **entire app** after this route’s styles load (e.g. interview scenarios, acronym page, shell copy). Navigating away usually **does not** remove those global rules until a full reload—classic “fixed my page, broke the product” behavior.
- Roster-specific rules are nested under **`.team-roster`** to limit **class** selectors to this feature; the **tag** selector is intentionally **unscoped** as the smell (someone “just” styled paragraphs globally).
- **Hard-coded hex colors** repeated many times (**`#3949ab`**, **`#616161`**, **`#e0e0e0`**, **`#c62828`**, **`#ffffff`**) instead of **Material CSS variables** (e.g. **`var(--mat-sys-*)`**) or project tokens. Changing the theme or supporting dark mode requires error-prone find-and-replace.
- **Repetitive declarations** across **`.btn-primary`**, **`.btn-outline`**, **`.headline`**, **`.panel`**, **`.user-name`**, etc.—same palette copy-pasted rather than **`@mixin`**, **custom properties**, or design-system alignment.
- **Box shadow** uses **`rgba(57, 73, 171, …)`**—another duplicate of the primary hue, easy to drift from the hex literals.

---

## Architecture and testability

- **Single component** owns HTTP, timers, storage, filtering, sorting, and presentation—hard to unit test in isolation without heavy **`HttpClientTestingModule`** and time mocking.
- **No dedicated service** for API + cache policy; logic is not reusable or mock-swappable in a thin component.

---

## Security (context-dependent)

- Data is from a **third-party demo API** over HTTPS; still worth noting **trust boundaries** if this pattern were copied for real PII.
- **`innerHTML`** is not used here; **`localStorage`** replay is the main tampering vector for this screen.

---

## Summary for scoring (senior)

Strong candidates typically mention: **subscription + interval + resize teardown**, **stale HTTP / in-flight HTTP handlers**, **template-driven CD cost**, **`track` by stable id**, **typing/validation**, **sort mutating in place**, **localStorage robustness**, **`<div>`-as-button and a11y**, **`ViewEncapsulation.None` + global `p` rules**, **hex soup vs tokens/theming**, and **splitting concerns** for testability—prioritized by **risk** (leaks, wrong data on screen, exclusion, cross-route CSS) over style-only nits.
