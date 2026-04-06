import { createAction, props } from '@ngrx/store';

export const selectStory = createAction(
  '[Hacker News UI] Select Story',
  props<{ storyId: number }>(),
);

export const closeDrawer = createAction('[Hacker News UI] Close Drawer');
