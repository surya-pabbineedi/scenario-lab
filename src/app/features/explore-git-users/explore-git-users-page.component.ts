import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { ExploreGitUsersSelectComponent } from './explore-git-users-select.component';

@Component({
  selector: 'app-explore-git-users-page',
  imports: [MatTabsModule, ExploreGitUsersSelectComponent],
  template: `
    <div class="mat-typography page">
      <mat-tab-group mat-align-tabs="start">
        <mat-tab label="Find a GitHub user">
          <div class="tab-body">
            <h2>Exercise: GitHub user search</h2>
            <p>
              Below is an autocomplete field backed by GitHub’s user search API. The scenario is adapted from the
              angular-perks / kitchen-sink style demo; the implementation is left rough on purpose.
            </p>
            <p><strong>Your goal:</strong> make the control behave predictably and show chosen users in the list under the field.</p>
            <section class="goals" aria-label="What to improve">
              <h3 class="goals-title">What to fix (in your own words, these ideas)</h3>
              <ol>
                <li>
                  <strong>Fewer API calls.</strong> Don’t hit the network on every keystroke; wait until the user pauses typing (about half a second is enough).
                </li>
                <li>
                  <strong>Only search when it makes sense.</strong> Run a search only when the typed text is at least two characters (before or after trimming—decide and stay consistent).
                </li>
                <li>
                  <strong>Stale results.</strong> If the user types again before the last request finishes, the older response should not “win” over a newer one.
                </li>
                <li>
                  <strong>Tell the parent.</strong> When someone picks a user from the list, the parent should learn about it so the “Selected” chips can update.
                </li>
              </ol>
            </section>
            <p class="hint">
              Hint: most of this lives in one component’s RxJS pipeline and one output event. You don’t need NgRx here unless you want extra practice.
            </p>
            <app-explore-git-users-select />
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: `
    .page {
      padding: 1rem 1.5rem 2rem;
      max-width: 48rem;
    }
    .tab-body {
      padding: 1rem 0;
    }
    .tab-body h2 {
      margin-top: 0;
      font-size: 1.25rem;
    }
    .goals {
      margin: 1rem 0;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      background: var(--mat-sys-surface-container-low);
    }
    .goals-title {
      margin: 0 0 0.5rem;
      font-size: 1rem;
      font-weight: 500;
    }
    .goals ol {
      margin: 0;
      padding-left: 1.25rem;
    }
    .goals li {
      margin: 0.5rem 0;
    }
    .hint {
      font-size: 0.875rem;
      color: var(--mat-sys-on-surface-variant);
    }
  `,
})
export class ExploreGitUsersPageComponent {}
