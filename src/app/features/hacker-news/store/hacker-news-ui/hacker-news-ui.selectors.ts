import { createSelector } from '@ngrx/store';
import { AppState } from '../app.state';

export const selectHackerNewsUiState = (state: AppState) => state.hackerNewsUi;

export const selectSelectedStoryId = createSelector(
  selectHackerNewsUiState,
  (ui) => ui.selectedStoryId,
);

export const selectDrawerOpen = createSelector(
  selectHackerNewsUiState,
  (ui) => ui.drawerOpen,
);
