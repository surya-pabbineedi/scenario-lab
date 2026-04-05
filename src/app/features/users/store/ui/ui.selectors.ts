import { createSelector } from '@ngrx/store';
import { AppState } from '../app.state';

export const selectUiState = (state: AppState) => state.ui;

export const selectSelectedUserId = createSelector(selectUiState, (ui) => ui.selectedUserId);

export const selectDrawerOpen = createSelector(selectUiState, (ui) => ui.drawerOpen);
