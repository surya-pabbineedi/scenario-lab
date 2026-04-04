import { Component, inject } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore, Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { counterReducer } from './store/counter.reducer';
import { AppState } from './store/app.state';
import { increment, decrement, reset } from './store/counter.actions';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  template: `
    <div style="padding: 2rem; font-family: system-ui, sans-serif;">
      <h1>Angular with NgRx Store</h1>
      <p>This app demonstrates state management using @ngrx/store</p>

      <div style="margin: 2rem 0; padding: 1.5rem; background: #f5f5f5; border-radius: 8px;">
        <h2>Counter Example</h2>
        <div style="display: flex; align-items: center; gap: 1rem; margin-top: 1rem;">
          <button (click)="onDecrement()" style="padding: 0.5rem 1rem; font-size: 1.2rem; cursor: pointer;">
            --
          </button>
          <span style="font-size: 1.5rem; font-weight: bold; min-width: 100px; text-align: center;">
            Counter: {{ count$ | async }}
          </span>
          <button (click)="onIncrement()" style="padding: 0.5rem 1rem; font-size: 1.2rem; cursor: pointer;">
            ++
          </button>
          <button (click)="onReset()" style="padding: 0.5rem 1rem; cursor: pointer;">
            Reset
          </button>
        </div>
      </div>

      <div style="margin-top: 2rem; padding: 1rem; background: #e3f2fd; border-radius: 8px;">
        <h3>About NgRx Store</h3>
        <ul>
          <li>Centralized state management for Angular applications</li>
          <li>Predictable state updates through actions and reducers</li>
          <li>Easy debugging with Redux DevTools</li>
          <li>Immutable state management</li>
        </ul>
      </div>
    </div>
  `,
})
export class App {
  private store = inject(Store<AppState>);
  count$ = this.store.select(state => state.counter.count);

  onIncrement() {
    this.store.dispatch(increment());
  }

  onDecrement() {
    this.store.dispatch(decrement());
  }

  onReset() {
    this.store.dispatch(reset());
  }
}

bootstrapApplication(App, {
  providers: [
    provideStore({ counter: counterReducer })
  ]
});
