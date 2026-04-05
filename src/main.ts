import { provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { usersUiReducer } from './app/features/users/store/users-ui/users-ui.reducer';
import { UsersEffects } from './app/features/users/store/users/users.effects';
import { usersReducer } from './app/features/users/store/users/users.reducer';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideAnimationsAsync(),
    provideRouter(routes),
    provideStore({ users: usersReducer, usersUi: usersUiReducer }),
    provideEffects([UsersEffects]),
  ],
});
