import { createReducer, on } from '@ngrx/store';
import { Post } from '../../types/post.model';
import { User } from '../../types/user.model';
import {
  loadPosts,
  loadPostsFailure,
  loadPostsSuccess,
  loadUsers,
  loadUsersFailure,
  loadUsersSuccess,
} from './users.actions';

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

export interface UsersState {
  list: User[];
  listStatus: LoadStatus;
  listError: string | null;
  postsByUserId: Record<number, Post[]>;
  postsStatusByUserId: Record<number, LoadStatus>;
  postsErrorByUserId: Record<number, string | null>;
}

export const initialUsersState: UsersState = {
  list: [],
  listStatus: 'idle',
  listError: null,
  postsByUserId: {},
  postsStatusByUserId: {},
  postsErrorByUserId: {},
};

export const usersReducer = createReducer(
  initialUsersState,
  on(loadUsers, (state) => ({
    ...state,
    listStatus: 'loading',
    listError: null,
  })),
  on(loadUsersSuccess, (state, { users }) => ({
    ...state,
    list: users,
    listStatus: 'success',
    listError: null,
  })),
  on(loadUsersFailure, (state, { error }) => ({
    ...state,
    listStatus: 'error',
    listError: error,
  })),
  on(loadPosts, (state, { userId }) => ({
    ...state,
    postsStatusByUserId: { ...state.postsStatusByUserId, [userId]: 'loading' },
    postsErrorByUserId: { ...state.postsErrorByUserId, [userId]: null },
  })),
  on(loadPostsSuccess, (state, { userId, posts }) => ({
    ...state,
    postsByUserId: { ...state.postsByUserId, [userId]: posts },
    postsStatusByUserId: { ...state.postsStatusByUserId, [userId]: 'success' },
    postsErrorByUserId: { ...state.postsErrorByUserId, [userId]: null },
  })),
  on(loadPostsFailure, (state, { userId, error }) => ({
    ...state,
    postsStatusByUserId: { ...state.postsStatusByUserId, [userId]: 'error' },
    postsErrorByUserId: { ...state.postsErrorByUserId, [userId]: error },
  })),
);
