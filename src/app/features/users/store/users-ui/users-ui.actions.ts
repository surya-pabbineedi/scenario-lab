import { createAction, props } from '@ngrx/store';

export const selectUser = createAction('[Users UI] Select User', props<{ userId: number }>());

export const closeDrawer = createAction('[Users UI] Close Drawer');
