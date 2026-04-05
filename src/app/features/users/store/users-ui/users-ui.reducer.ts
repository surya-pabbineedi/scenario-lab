import { createReducer, on } from '@ngrx/store';
import { closeDrawer, selectUser } from './users-ui.actions';

export interface UsersUiState {
  selectedUserId: number | null;
  drawerOpen: boolean;
}

export const initialUsersUiState: UsersUiState = {
  selectedUserId: null,
  drawerOpen: false,
};

export const usersUiReducer = createReducer(
  initialUsersUiState,
  on(selectUser, (state, { userId }) => ({
    ...state,
    selectedUserId: userId,
    drawerOpen: true,
  })),
  on(closeDrawer, (state) => ({
    ...state,
    drawerOpen: false,
  })),
);
