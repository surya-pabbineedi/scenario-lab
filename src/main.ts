import { provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { hackerNewsUiReducer } from './app/features/hacker-news/store/hacker-news-ui/hacker-news-ui.reducer';
import { HackerNewsEffects } from './app/features/hacker-news/store/hacker-news/hacker-news.effects';
import { hackerNewsReducer } from './app/features/hacker-news/store/hacker-news/hacker-news.reducer';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideAnimationsAsync(),
    provideRouter(routes, withComponentInputBinding()),
    provideStore({ hackerNews: hackerNewsReducer, hackerNewsUi: hackerNewsUiReducer }),
    provideEffects([HackerNewsEffects]),
  ],
});
