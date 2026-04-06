import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink } from '@angular/router';

/** Suggested time box per exercise when the facilitator does not specify one. */
const DEFAULT_MINUTES_PER_SCENARIO = 35;

@Component({
  selector: 'app-scenarios-page',
  host: { class: 'scenarios-page' },
  imports: [RouterLink, MatButtonModule, MatDividerModule],
  template: `
    <div class="mat-typography scenarios-page__inner">
      <h1 class="scenarios-page__title">Interview scenarios</h1>
      <p class="scenarios-page__lead">
        This app holds <strong>intentionally imperfect</strong> code paths for live coding and take-home style interviews.
        Your facilitator will tell you which scenario(s) to tackle and how long you have.
      </p>
      <section class="scenarios-page__time" aria-label="Time limit">
        <h2 class="scenarios-page__section-title">Time limit</h2>
        <p>
          Unless your interviewer says otherwise, plan to <strong>finish your fixes within about
          {{ minutesPerScenario }} minutes per scenario</strong> you are assigned. Staying in scope and explaining trade-offs
          counts as much as “perfect” code.
        </p>
      </section>
      <mat-divider class="scenarios-page__divider" />
      <section class="scenarios-page__list" aria-label="Available scenarios">
        <article class="scenarios-page__card" aria-labelledby="scenarios-scenario-1-title">
          <h3 id="scenarios-scenario-1-title" class="scenarios-page__card-title">Scenario 1: Phrase to acronym (functional TS)</h3>
          <p>
            <strong>Route:</strong> <code>/acronym-exercise</code>. Plain TypeScript logic, not an Angular bug hunt: implement
            <code>phraseToAcronym</code> in the feature folder using a <strong>functional programming</strong> style.
          </p>
          <p>
            <strong>Problem:</strong> derive a 2–4 letter uppercase acronym from a phrase; behavior is defined by the
            examples on that page (multi-word phrases, single words, and edge cases like two-letter tokens).
          </p>
          <a mat-stroked-button color="primary" routerLink="/acronym-exercise">Open acronym exercise</a>
        </article>
        <article class="scenarios-page__card" aria-labelledby="scenarios-scenario-2-title">
          <h3 id="scenarios-scenario-2-title" class="scenarios-page__card-title">Scenario 2: Hacker News feed</h3>
          <p>
            <strong>Route:</strong> <code>/</code> (home). The story list is driven by the <code>feed</code> query parameter
            (try the <em>new</em>, <em>past</em>, and <em>jobs</em> links in the page header).
          </p>
          <p>
            <strong>Problem:</strong> after the first load, changing the feed via those links does not reliably load the
            correct stories. Something about how the route is read is too static for in-app navigation.
          </p>
          <h4 id="scenarios-scenario-2-1-title" class="scenarios-page__card-subtitle">Scenario 2.1: Unit tests after the feed fix</h4>
          <p>
            <strong>Where:</strong> <code>hacker-news-page.component.spec.ts</code> (and any harness you add). Optional
            follow-on once you have addressed the feed problem above.
          </p>
          <p>
            <strong>Problem:</strong> a common fix is to react to <code>ActivatedRoute</code> query params with an observable
            instead of only reading <code>snapshot</code> in <code>ngOnInit</code>. The spec file currently stubs a static
            snapshot only. After that production change, specs may fail, become misleading, or no longer prove the right
            <code>loadStories</code> dispatches when the feed changes in-app. Update the tests (and test doubles) so they stay
            honest: still assert correct feeds, including navigation-style changes, without brittle coupling to one lifecycle
            hook if you move the dispatch.
          </p>
          <a mat-stroked-button color="primary" routerLink="/">Open Hacker News</a>
        </article>
        <article class="scenarios-page__card" aria-labelledby="scenarios-scenario-3-title">
          <h3 id="scenarios-scenario-3-title" class="scenarios-page__card-title">Scenario 3: Hacker News comments (drawer)</h3>
          <p>
            <strong>Route:</strong> same as above (<code>/</code>). Open a story so the side drawer loads top-level comments.
          </p>
          <p>
            <strong>Problem:</strong> choosing a story kicks off comment loading, but if you activate the same story again
            while a load is already in flight, the app starts the work over instead of leaving the in-progress request alone
            (or no-oping until it finishes). That wastes network work and can make the UI feel jumpy.
          </p>
          <a mat-stroked-button color="primary" routerLink="/">Open Hacker News</a>
        </article>
        <article class="scenarios-page__card" aria-labelledby="scenarios-scenario-4-title">
          <h3 id="scenarios-scenario-4-title" class="scenarios-page__card-title">Scenario 4: Explore Git users (autocomplete)</h3>
          <p>
            <strong>Route:</strong> <code>/explore-git-users</code>. The page repeats concrete goals (debouncing, min length,
            stale requests, parent notification).
          </p>
          <p>
            <strong>Problem:</strong> the autocomplete pipeline and selection handling are left rough on purpose—network
            behavior, error shapes, and telling the parent about a chosen user need hardening.
          </p>
          <a mat-stroked-button color="primary" routerLink="/explore-git-users">Open Explore Git users</a>
        </article>
        <article class="scenarios-page__card" aria-labelledby="scenarios-scenario-5-title">
          <h3 id="scenarios-scenario-5-title" class="scenarios-page__card-title">
            Scenario 5: Code review — team roster (senior)
          </h3>
          <p>
            <strong>Route:</strong> <code>/code-review-roster</code>. A small “team roster” screen backed by a public JSON
            API. The feature is meant to look plausible at a glance but is <strong>not</strong> written to production
            standards.
          </p>
          <p>
            <strong>Problem:</strong> without changing behavior yet, review the implementation (component, template, HTTP,
            storage, lifecycle) and call out what you would improve and why—architecture, typing, reliability, performance,
            accessibility, security, and testability. Senior candidates should go beyond surface style and tie comments to
            risk and maintainability. Refactoring is optional unless your facilitator asks for it.
          </p>
          <a mat-stroked-button color="primary" routerLink="/code-review-roster">Open code review roster</a>
        </article>
      </section>
    </div>
  `,
  styles: `
    .scenarios-page__inner {
      padding: 1rem 1.5rem 2rem;
      max-width: 48rem;
    }
    .scenarios-page__title {
      margin: 0 0 0.5rem;
      font-size: 1.5rem;
      font-weight: 500;
    }
    .scenarios-page__lead {
      margin: 0 0 1.25rem;
      line-height: 1.5;
    }
    .scenarios-page__section-title {
      margin: 0 0 0.5rem;
      font-size: 1.125rem;
      font-weight: 500;
    }
    .scenarios-page__time p {
      margin: 0;
      line-height: 1.5;
    }
    .scenarios-page__divider {
      margin: 1.25rem 0;
    }
    .scenarios-page__card {
      margin-bottom: 1.25rem;
      padding: 1rem 1.25rem;
      border-radius: 8px;
      background: var(--mat-sys-surface-container-low);
    }
    .scenarios-page__card:last-of-type {
      margin-bottom: 0;
    }
    .scenarios-page__card-title {
      margin: 0 0 0.5rem;
      font-size: 1.05rem;
      font-weight: 500;
    }
    .scenarios-page__card-subtitle {
      margin: 1rem 0 0.5rem;
      font-size: 1rem;
      font-weight: 500;
    }
    .scenarios-page__card p {
      margin: 0 0 0.75rem;
      line-height: 1.5;
    }
    .scenarios-page__card p:last-of-type {
      margin-bottom: 0.75rem;
    }
    .scenarios-page__card a {
      margin-top: 0.25rem;
    }
  `,
})
export class ScenariosPageComponent {
  readonly minutesPerScenario = DEFAULT_MINUTES_PER_SCENARIO;
}
