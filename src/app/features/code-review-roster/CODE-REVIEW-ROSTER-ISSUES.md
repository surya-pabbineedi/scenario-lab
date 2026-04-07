# Code review roster — facilitator notes (what’s wrong)

This document is for **interviewers and facilitators**. It lists intentional problems in the team roster feature (`/code-review-roster`) so you can steer discussion and compare against a strong senior answer.

---

## Subscriptions and teardown

- **`HttpClient.get(...).subscribe(...)`** is not tied to destroy. The Observable usually **completes** after one response, so it is not an infinite subscription leak—but **in-flight** responses can still run handlers after navigation; overlapping requests can still produce **stale** UI. Strong answers mention **`takeUntilDestroyed`**, **`switchMap`**, or **`async` pipe** / **`resource()`** for cancellation and sequencing, not “Angular unsubscribes for me.”
- **`fromEvent(globalThis, 'resize').subscribe(...)`** never unsubscribes. The listener stays on `window` after the user leaves the route, so work and references can leak until refresh. The handler updates **`layoutCompact`** (and the template reads it), so **every resize event** runs change detection for this component—there is **no debouncing or `auditTime`**, so dragging a window edge can spam work.
- **`setInterval`** for periodic refresh is never cleared in **`ngOnDestroy`** (the hook is empty). Intervals keep firing and calling **`fetchUsers`** after navigation.
- **`document.addEventListener('click', …)`** in **`ngOnInit`** is never removed. Another native listener that survives route teardown.
- **`OnDestroy` is implemented** but unused for cleanup, which is misleading and easy to miss in review.

---

## Inputs, `ngOnChanges`, and router binding

- **`withComponentInputBinding()`** is enabled in **`main.ts`** so **`data.pageHeading`** and the **`stamp`** query param bind to **`@Input()`** properties on this component. That is fine when intentional, but teams should watch for **name collisions** between query keys / **`data`** keys and **`@Input()`** names on **other** routed components.
- **`ngOnChanges` reassigns `pageHeading`**, an **`@Input()`**, from inside the child—**one-way data flow** is broken: the router’s value and the field the template reads can **diverge**, and revisiting the route can **stack** transformations if the guard (`includes('—')`) ever fails to match.
- **`ngOnChanges` calls `fetchUsers(true)`** when **`stamp`** changes (not on the first change). Wiring **HTTP** to input churn is brittle (hard to test, easy to double-load with other lifecycle hooks, surprising when only the URL query changes).

---

## HTTP behavior and races

- **No request cancellation or deduplication.** Rapid **Reload** clicks or interval + manual reload can overlap; a **slower** response can finish **after** a **newer** one and overwrite **`rows`** (stale result wins).
- **`busy` / spinner** only reflects “a request started with `showSpinner`,” not in-flight count; overlapping requests can clear **`busy`** early or leave odd UX.
- **Hard-coded URL** in the component instead of config, environment, or an injectable API client—hard to test and swap.

---

## Change detection and list rendering

- **`rowsForView()`**, **`managerNames()`**, and **`rowAccentClass(u)`** are called from the template. They run on **every** change detection cycle, not only when **`rows`** or **`q`** change—unnecessary allocations (e.g. **`filter`** creates new arrays) and work at scale.
- **`@for (...; track $index)`** tracks **list position**, not a stable user id. After **filtering** or **sorting**, the same index can refer to a **different** user between updates—DOM reuse can show the wrong row until the next full refresh. Strong answers prefer **`track u.id`** (or equivalent stable key).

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

- **`console.log('team roster loaded', body)`** dumps the **full API payload** on every successful load—noise in production and a **PII-style** habit if the API ever returns sensitive fields.
- **`console.log`** for HTTP failure is not a product-grade error path; **`err`** is surfaced generically (“see console”) instead of actionable messaging, retry, or correlation id.
- **`Something went wrong (see console)`** couples UX to dev tooling.

---

## Template and forms

- **`[value]="q"`** plus **`(input)="q = $any($event.target).value"`** bypasses **`NgModel` / signal forms**, uses **`$any`**, and is brittle compared to **`ngModel`**, **`formControl`**, or **`(input)`** with a typed target guard.
- Filter is **case-sensitive** substring only (**`indexOf`**); no normalization, debouncing, or accessibility hints beyond Material defaults.

---

## HTML semantics and accessibility

- **Primary actions are `<div>` elements** with **`(click)`** and visual button styling (**`.btn-primary` / `.btn-outline`**), not **`<button>`**—including **Copy all emails**. They are not keyboard-focusable by default, do not participate as native controls with **Enter/Space**, and lack **`role="button"`** / **`tabindex="0"`** unless added—bad for assistive tech and power users.
- **External links** use **`target="_blank"`** without **`rel="noopener noreferrer"`**—**`window.opener`** and referrer leakage are worth mentioning for senior reviewers.
- **Person name** is a **`<div>`** inside **`li`** where inline phrasing content (**`<span>`** or headings) would match semantics better for some screen-reader flows (minor compared to fake buttons).
- Loading and error states are partial: spinner region could use **`aria-busy`** / live region patterns depending on how strict you want the bar.

---

## CSS and theming

- **`ViewEncapsulation.None`** on the component: this stylesheet is injected **without** emulated encapsulation. A bare **`p { … }`** rule at the bottom applies to **every** **`<p>`** in the **entire app** after this route’s styles load (e.g. interview scenarios, other feature pages, shell copy). Navigating away usually **does not** remove those global rules until a full reload—classic “fixed my page, broke the product” behavior.
- A global **`a { … !important }`** block does the same for **all links** in the app while this route is active—another encapsulation leak.
- Roster-specific rules are nested under **`.team-roster`** to limit **class** selectors to this feature; the **tag** selectors are intentionally **unscoped** as the smell (someone “just” styled paragraphs and anchors globally).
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
- **`trustedCatchPhrase`** uses **`DomSanitizer.bypassSecurityTrustHtml`**: if the API (or tampered **`localStorage`**) ever served HTML, this **opts out** of Angular’s default sanitization—**XSS** and **policy** discussion for senior candidates.
- **`userWebsiteHref`** builds **`href`** from API strings without validating **scheme** (**`javascript:`**, **`data:`**, etc.)—another trust-boundary topic if this pattern were reused.
- **`navigator.clipboard.writeText`** has **no error handling**, **no permission UX**, and **no fallback** when clipboard API is unavailable.
- **`localStorage`** replay remains a **tampering** vector for **`rows`** shape and displayed fields.

---

## Summary for scoring (senior)

Strong candidates typically mention: **subscription + interval + resize + document click teardown**, **stale HTTP / in-flight HTTP handlers**, **`ngOnChanges` side effects and reassigning `@Input()`** / router **`withComponentInputBinding`** trade-offs, **template-driven CD cost** (including per-row helpers), **`track` by stable id (not `$index` when filtering)**, **typing/validation**, **sort mutating in place**, **localStorage robustness**, **sanitizer bypass + `innerHTML`**, **unvalidated `href`**, **`target="_blank"` without `rel`**, **clipboard robustness**, **`<div>`-as-button and a11y**, **`ViewEncapsulation.None` + global `p` / `a` rules**, **hex soup vs tokens/theming**, **verbose logging of payloads**, and **splitting concerns** for testability—prioritized by **risk** (leaks, wrong data on screen, exclusion, cross-route CSS, XSS) over style-only nits.
