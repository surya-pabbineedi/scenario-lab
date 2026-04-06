import { createSelector } from '@ngrx/store';
import { AppState } from '../app.state';
import { selectSelectedStoryId } from '../hacker-news-ui/hacker-news-ui.selectors';
import { LoadStatus } from './hacker-news.reducer';

export const selectHackerNewsState = (state: AppState) => state.hackerNews;

export const selectStoriesList = createSelector(selectHackerNewsState, (s) => s.stories);

export const selectStoriesListStatus = createSelector(selectHackerNewsState, (s) => s.listStatus);

export const selectStoriesListError = createSelector(selectHackerNewsState, (s) => s.listError);

export const selectActiveFeed = createSelector(selectHackerNewsState, (s) => s.activeFeed);

export const selectSelectedStory = createSelector(
  selectStoriesList,
  selectSelectedStoryId,
  (stories, id) => (id == null ? null : (stories.find((s) => s.id === id) ?? null)),
);

export const selectCommentsForSelectedStory = createSelector(
  selectHackerNewsState,
  selectSelectedStoryId,
  (hn, id) => {
    if (id == null) {
      return null;
    }
    return hn.commentsByStoryId[id] ?? null;
  },
);

export const selectCommentsStatusForSelectedStory = createSelector(
  selectHackerNewsState,
  selectSelectedStoryId,
  (hn, id): LoadStatus | null => {
    if (id == null) {
      return null;
    }
    return hn.commentsStatusByStoryId[id] ?? 'idle';
  },
);

export const selectCommentsErrorForSelectedStory = createSelector(
  selectHackerNewsState,
  selectSelectedStoryId,
  (hn, id): string | null => {
    if (id == null) {
      return null;
    }
    return hn.commentsErrorByStoryId[id] ?? null;
  },
);
