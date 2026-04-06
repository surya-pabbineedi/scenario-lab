import { Component } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { phraseToAcronym } from './phrase-to-acronym';

@Component({
  selector: 'app-acronym-exercise-page',
  host: { class: 'acronym-exercise-page' },
  imports: [MatDividerModule],
  template: `
    <div class="mat-typography acronym-exercise-page__inner">
      <h1 class="acronym-exercise-page__title">Scenario 1: Phrase to acronym (FP)</h1>
      <p class="acronym-exercise-page__lead">
        This exercise is <strong>TypeScript and logic</strong>, not Angular-specific. Implement the function in
        <code>phrase-to-acronym.ts</code> using a functional style, then refresh—the preview below calls your export.
      </p>
      <section class="acronym-exercise-page__panel" aria-label="Exercise specification">
        <h2 class="acronym-exercise-page__section-title">Specification</h2>
        <pre class="acronym-exercise-page__spec">{{ spec }}</pre>
      </section>
      <mat-divider class="acronym-exercise-page__divider" />
      <section class="acronym-exercise-page__panel" aria-label="Placeholder preview">
        <h2 class="acronym-exercise-page__section-title">Live preview (stub until you implement)</h2>
        <p class="acronym-exercise-page__hint">
          The component imports <code>phraseToAcronym</code> and runs it on sample phrases. Expected outputs are shown in
          the spec.
        </p>
        <ul class="acronym-exercise-page__results">
          @for (row of samples; track row.phrase) {
            <li>
              <span class="acronym-exercise-page__phrase">{{ row.phrase }}</span>
              <span class="acronym-exercise-page__arrow">→</span>
              <code class="acronym-exercise-page__out">{{ row.actual }}</code>
              <span class="acronym-exercise-page__expected">(expected {{ row.expected }})</span>
            </li>
          }
        </ul>
      </section>
    </div>
  `,
  styles: `
    .acronym-exercise-page__inner {
      padding: 1rem 1.5rem 2rem;
      max-width: 48rem;
    }
    .acronym-exercise-page__title {
      margin: 0 0 0.5rem;
      font-size: 1.5rem;
      font-weight: 500;
    }
    .acronym-exercise-page__lead {
      margin: 0 0 1.25rem;
      line-height: 1.5;
    }
    .acronym-exercise-page__lead code {
      font-size: 0.9em;
    }
    .acronym-exercise-page__section-title {
      margin: 0 0 0.5rem;
      font-size: 1.05rem;
      font-weight: 500;
    }
    .acronym-exercise-page__panel {
      margin-bottom: 0.25rem;
    }
    .acronym-exercise-page__spec {
      margin: 0;
      padding: 0.75rem 1rem;
      overflow-x: auto;
      font-size: 0.8125rem;
      line-height: 1.45;
      border-radius: 8px;
      background: var(--mat-sys-surface-container-highest);
      color: var(--mat-sys-on-surface);
    }
    .acronym-exercise-page__divider {
      margin: 1.25rem 0;
    }
    .acronym-exercise-page__hint {
      margin: 0 0 0.75rem;
      font-size: 0.875rem;
      color: var(--mat-sys-on-surface-variant);
      line-height: 1.5;
    }
    .acronym-exercise-page__results {
      margin: 0;
      padding-left: 1.25rem;
      line-height: 1.6;
    }
    .acronym-exercise-page__results li {
      margin: 0.35rem 0;
    }
    .acronym-exercise-page__phrase {
      font-style: italic;
    }
    .acronym-exercise-page__arrow {
      margin: 0 0.35rem;
      color: var(--mat-sys-on-surface-variant);
    }
    .acronym-exercise-page__out {
      font-weight: 500;
    }
    .acronym-exercise-page__expected {
      margin-left: 0.5rem;
      font-size: 0.8125rem;
      color: var(--mat-sys-on-surface-variant);
    }
  `,
})
export class AcronymExercisePageComponent {
  readonly spec = `// Write a function that accepts a phrase as a string, and generates an acronym of it.

// Constraints:
// - Output length: 2-4 character
// - Output should be all capital letters

// Examples:
// Application Performance -> AP
// The Department of Homeland Security -> DHS
// Texas -> TXS
// US Air Force -> USAF`;

  readonly samples = [
    { phrase: 'Application Performance', expected: 'AP' },
    { phrase: 'The Department of Homeland Security', expected: 'DHS' },
    { phrase: 'Texas', expected: 'TXS' },
    { phrase: 'US Air Force', expected: 'USAF' },
  ].map((row) => ({
    ...row,
    actual: phraseToAcronym(row.phrase),
  }));
}

