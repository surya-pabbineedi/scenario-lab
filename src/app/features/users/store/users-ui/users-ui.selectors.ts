import { createSelector } from '@ngrx/store';
import { AppState } from '../app.state';

export const selectUsersUiState = (state: AppState) => state.usersUi;

export const selectSelectedUserId = createSelector(
  selectUsersUiState,
  (usersUi) => usersUi.selectedUserId,
);

export const selectDrawerOpen = createSelector(selectUsersUiState, (usersUi) => usersUi.drawerOpen);
