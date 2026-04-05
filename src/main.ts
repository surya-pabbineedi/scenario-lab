import { provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { UsersPageComponent } from './app/features/users/components/users-page.component';
import { uiReducer } from './app/features/users/store/ui/ui.reducer';
import { UsersEffects } from './app/features/users/store/users/users.effects';
import { usersReducer } from './app/features/users/store/users/users.reducer';

bootstrapApplication(UsersPageComponent, {
  providers: [
    provideHttpClient(),
    provideAnimationsAsync(),
    provideStore({ users: usersReducer, ui: uiReducer }),
    provideEffects([UsersEffects]),
  ],
});
