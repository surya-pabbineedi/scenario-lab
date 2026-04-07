import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'scenarios',
    loadComponent: () =>
      import('./features/scenarios/scenarios-page.component').then((m) => m.ScenariosPageComponent),
  },
  {
    path: '',
    loadComponent: () =>
      import('./features/hacker-news/components/hacker-news-page.component').then(
        (m) => m.HackerNewsPageComponent,
      ),
  },
  {
    path: 'explore-git-users',
    loadComponent: () =>
      import('./features/explore-git-users/explore-git-users-page.component').then(
        (m) => m.ExploreGitUsersPageComponent,
      ),
  },
  {
    path: 'code-review-roster',
    loadComponent: () =>
      import('./features/code-review-roster/code-review-roster-page.component').then(
        (m) => m.CodeReviewRosterPageComponent,
      ),
    data: { pageHeading: 'Team roster (demo)' },
  },
];
