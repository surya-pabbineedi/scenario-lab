import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { catchError, filter, map, switchMap, withLatestFrom } from 'rxjs/operators';
import { JsonPlaceholderService } from '../../services/json-placeholder.service';
import { httpErrorMessage } from '../../utils/http-error-message';
import { AppState } from '../app.state';
import { selectUser } from '../ui/ui.actions';
import {
  loadPosts,
  loadPostsFailure,
  loadPostsSuccess,
  loadUsers,
  loadUsersFailure,
  loadUsersSuccess,
} from './users.actions';
import { selectUsersState } from './users.selectors';

@Injectable()
export class UsersEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(JsonPlaceholderService);
  private readonly store = inject(Store<AppState>);

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadUsers),
      switchMap(() =>
        this.api.getUsers().pipe(
          map((users) => loadUsersSuccess({ users })),
          catchError((err) => of(loadUsersFailure({ error: httpErrorMessage(err) }))),
        ),
      ),
    ),
  );

  /** When a user is selected, request posts only if not already loading or cached. */
  requestPostsOnSelect$ = createEffect(() =>
    this.actions$.pipe(
      ofType(selectUser),
      withLatestFrom(this.store.select(selectUsersState)),
      filter(([action, usersState]) => {
        const status = usersState.postsStatusByUserId[action.userId];
        return status !== 'loading' && status !== 'success';
      }),
      map(([action]) => loadPosts({ userId: action.userId })),
    ),
  );

  loadPosts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadPosts),
      switchMap(({ userId }) =>
        this.api.getPostsByUserId(userId).pipe(
          map((posts) => loadPostsSuccess({ userId, posts })),
          catchError((err) => of(loadPostsFailure({ userId, error: httpErrorMessage(err) }))),
        ),
      ),
    ),
  );
}
