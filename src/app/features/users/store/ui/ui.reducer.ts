import { createReducer, on } from '@ngrx/store';
import { closeDrawer, selectUser } from './ui.actions';

export interface UiState {
  selectedUserId: number | null;
  drawerOpen: boolean;
}

export const initialUiState: UiState = {
  selectedUserId: null,
  drawerOpen: false,
};

export const uiReducer = createReducer(
  initialUiState,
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
