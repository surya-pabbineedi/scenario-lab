import { provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { UsersPageComponent } from './app/features/users/components/users-page.component';
import { usersUiReducer } from './app/features/users/store/users-ui/users-ui.reducer';
import { UsersEffects } from './app/features/users/store/users/users.effects';
import { usersReducer } from './app/features/users/store/users/users.reducer';

bootstrapApplication(UsersPageComponent, {
  providers: [
    provideHttpClient(),
    provideAnimationsAsync(),
    provideStore({ users: usersReducer, usersUi: usersUiReducer }),
    provideEffects([UsersEffects]),
  ],
});
