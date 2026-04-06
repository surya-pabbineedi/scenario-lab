import { createReducer, on } from '@ngrx/store';
import { closeDrawer, selectStory } from './hacker-news-ui.actions';

export interface HackerNewsUiState {
  selectedStoryId: number | null;
  drawerOpen: boolean;
}

export const initialHackerNewsUiState: HackerNewsUiState = {
  selectedStoryId: null,
  drawerOpen: false,
};

export const hackerNewsUiReducer = createReducer(
  initialHackerNewsUiState,
  on(selectStory, (state, { storyId }) => ({
    ...state,
    selectedStoryId: storyId,
    drawerOpen: true,
  })),
  on(closeDrawer, (state) => ({
    ...state,
    drawerOpen: false,
  })),
);
