import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { JsonPlaceholderService } from '../../services/json-placeholder.service';
import { httpErrorMessage } from '../../utils/http-error-message';
import { selectUser } from '../users-ui/users-ui.actions';
import {
  loadPosts,
  loadPostsFailure,
  loadPostsSuccess,
  loadUsers,
  loadUsersFailure,
  loadUsersSuccess,
} from './users.actions';

@Injectable()
export class UsersEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(JsonPlaceholderService);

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

  /** Every select dispatches a posts load (no success/loading skip in the store). */
  requestPostsOnSelect$ = createEffect(() =>
    this.actions$.pipe(
      ofType(selectUser),
      map((action) => loadPosts({ userId: action.userId })),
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
