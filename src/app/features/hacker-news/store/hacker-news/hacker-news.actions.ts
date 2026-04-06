import { createAction, props } from '@ngrx/store';
import { HnStoryFeed } from '../../types/hn-feed.model';
import { HnItem } from '../../types/hn-item.model';

export const loadStories = createAction('[Hacker News] Load Stories', props<{ feed: HnStoryFeed }>());

export const loadStoriesSuccess = createAction(
  '[Hacker News] Load Stories Success',
  props<{ feed: HnStoryFeed; stories: HnItem[] }>(),
);

export const loadStoriesFailure = createAction(
  '[Hacker News] Load Stories Failure',
  props<{ feed: HnStoryFeed; error: string }>(),
);

export const loadStoryComments = createAction(
  '[Hacker News] Load Story Comments',
  props<{ storyId: number }>(),
);

export const loadStoryCommentsSuccess = createAction(
  '[Hacker News] Load Story Comments Success',
  props<{ storyId: number; comments: HnItem[] }>(),
);

export const loadStoryCommentsFailure = createAction(
  '[Hacker News] Load Story Comments Failure',
  props<{ storyId: number; error: string }>(),
);
