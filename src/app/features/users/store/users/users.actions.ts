import { createAction, props } from '@ngrx/store';
import { Post } from '../../types/post.model';
import { User } from '../../types/user.model';

export const loadUsers = createAction('[Users] Load List');

export const loadUsersSuccess = createAction(
  '[Users] Load List Success',
  props<{ users: User[] }>(),
);

export const loadUsersFailure = createAction(
  '[Users] Load List Failure',
  props<{ error: string }>(),
);

export const loadPosts = createAction('[Users] Load Posts', props<{ userId: number }>());

export const loadPostsSuccess = createAction(
  '[Users] Load Posts Success',
  props<{ userId: number; posts: Post[] }>(),
);

export const loadPostsFailure = createAction(
  '[Users] Load Posts Failure',
  props<{ userId: number; error: string }>(),
);
