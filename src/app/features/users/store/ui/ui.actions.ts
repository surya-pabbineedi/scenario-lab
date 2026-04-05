import { createAction, props } from '@ngrx/store';

export const selectUser = createAction('[UI] Select User', props<{ userId: number }>());

export const closeDrawer = createAction('[UI] Close Drawer');
