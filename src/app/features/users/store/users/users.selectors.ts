import { createSelector } from '@ngrx/store';
import { AppState } from '../app.state';
import { selectSelectedUserId } from '../users-ui/users-ui.selectors';
import { LoadStatus } from './users.reducer';

export const selectUsersState = (state: AppState) => state.users;

export const selectUsersList = createSelector(selectUsersState, (s) => s.list);

export const selectUsersListStatus = createSelector(selectUsersState, (s) => s.listStatus);

export const selectUsersListError = createSelector(selectUsersState, (s) => s.listError);

export const selectSelectedUser = createSelector(
  selectUsersList,
  selectSelectedUserId,
  (users, id) => (id == null ? null : (users.find((u) => u.id === id) ?? null)),
);

export const selectPostsForSelectedUser = createSelector(
  selectUsersState,
  selectSelectedUserId,
  (users, id) => {
    if (id == null) {
      return null;
    }
    return users.postsByUserId[id] ?? null;
  },
);

export const selectPostsStatusForSelectedUser = createSelector(
  selectUsersState,
  selectSelectedUserId,
  (users, id): LoadStatus | null => {
    if (id == null) {
      return null;
    }
    return users.postsStatusByUserId[id] ?? 'idle';
  },
);

export const selectPostsErrorForSelectedUser = createSelector(
  selectUsersState,
  selectSelectedUserId,
  (users, id): string | null => {
    if (id == null) {
      return null;
    }
    return users.postsErrorByUserId[id] ?? null;
  },
);
