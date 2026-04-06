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
        <h2 class="scenarios-page__section-title">Where the problems live</h2>
        <p class="scenarios-page__count">There are <strong>{{ scenarioCount }}</strong> scenarios below.</p>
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
    .scenarios-page__list .scenarios-page__section-title {
      margin-bottom: 0.35rem;
    }
    .scenarios-page__count {
      margin: 0 0 0.75rem;
      font-size: 0.9375rem;
      color: var(--mat-sys-on-surface-variant);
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
  /** Keep in sync with the number of scenario cards below. */
  readonly scenarioCount = 4;
}
