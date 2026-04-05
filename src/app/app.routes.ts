import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/users/components/users-page.component').then((m) => m.UsersPageComponent),
  },
  {
    path: 'explore-git-users',
    loadComponent: () =>
      import('./features/explore-git-users/explore-git-users-page.component').then(
        (m) => m.ExploreGitUsersPageComponent,
      ),
  },
];
