import { createReducer, on } from '@ngrx/store';
import { HnStoryFeed } from '../../types/hn-feed.model';
import { HnItem } from '../../types/hn-item.model';
import {
  loadStories,
  loadStoriesFailure,
  loadStoriesSuccess,
  loadStoryComments,
  loadStoryCommentsFailure,
  loadStoryCommentsSuccess,
} from './hacker-news.actions';

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

export interface HackerNewsState {
  stories: HnItem[];
  activeFeed: HnStoryFeed;
  listStatus: LoadStatus;
  listError: string | null;
  commentsByStoryId: Record<number, HnItem[]>;
  commentsStatusByStoryId: Record<number, LoadStatus>;
  commentsErrorByStoryId: Record<number, string | null>;
}

export const initialHackerNewsState: HackerNewsState = {
  stories: [],
  activeFeed: 'top',
  listStatus: 'idle',
  listError: null,
  commentsByStoryId: {},
  commentsStatusByStoryId: {},
  commentsErrorByStoryId: {},
};

export const hackerNewsReducer = createReducer(
  initialHackerNewsState,
  on(loadStories, (state, { feed }) => ({
    ...state,
    activeFeed: feed,
    listStatus: 'loading',
    listError: null,
  })),
  on(loadStoriesSuccess, (state, { feed, stories }) => ({
    ...state,
    activeFeed: feed,
    stories,
    listStatus: 'success',
    listError: null,
  })),
  on(loadStoriesFailure, (state, { feed, error }) => ({
    ...state,
    activeFeed: feed,
    listStatus: 'error',
    listError: error,
  })),
  on(loadStoryComments, (state, { storyId }) => ({
    ...state,
    commentsStatusByStoryId: { ...state.commentsStatusByStoryId, [storyId]: 'loading' },
    commentsErrorByStoryId: { ...state.commentsErrorByStoryId, [storyId]: null },
  })),
  on(loadStoryCommentsSuccess, (state, { storyId, comments }) => ({
    ...state,
    commentsByStoryId: { ...state.commentsByStoryId, [storyId]: comments },
    commentsStatusByStoryId: { ...state.commentsStatusByStoryId, [storyId]: 'success' },
    commentsErrorByStoryId: { ...state.commentsErrorByStoryId, [storyId]: null },
  })),
  on(loadStoryCommentsFailure, (state, { storyId, error }) => ({
    ...state,
    commentsStatusByStoryId: { ...state.commentsStatusByStoryId, [storyId]: 'error' },
    commentsErrorByStoryId: { ...state.commentsErrorByStoryId, [storyId]: error },
  })),
);
