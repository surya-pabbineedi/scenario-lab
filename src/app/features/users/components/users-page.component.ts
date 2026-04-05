import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDrawer, MatDrawerContainer, MatDrawerContent } from '@angular/material/sidenav';
import { Store } from '@ngrx/store';
import { AppState } from '../store/app.state';
import { closeDrawer, selectUser } from '../store/users-ui/users-ui.actions';
import { selectDrawerOpen, selectSelectedUserId } from '../store/users-ui/users-ui.selectors';
import { loadUsers } from '../store/users/users.actions';
import {
  selectPostsErrorForSelectedUser,
  selectPostsForSelectedUser,
  selectPostsStatusForSelectedUser,
  selectSelectedUser,
  selectUsersList,
  selectUsersListError,
  selectUsersListStatus,
} from '../store/users/users.selectors';

@Component({
  selector: 'app-users-page',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    MatListModule,
    MatProgressSpinnerModule,
    MatDrawerContainer,
    MatDrawer,
    MatDrawerContent,
  ],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss',
})
export class UsersPageComponent implements OnInit {
  private readonly store = inject(Store<AppState>);

  readonly users = this.store.selectSignal(selectUsersList);
  readonly listStatus = this.store.selectSignal(selectUsersListStatus);
  readonly listError = this.store.selectSignal(selectUsersListError);
  readonly drawerOpen = this.store.selectSignal(selectDrawerOpen);
  readonly selectedUser = this.store.selectSignal(selectSelectedUser);
  readonly selectedUserId = this.store.selectSignal(selectSelectedUserId);
  readonly posts = this.store.selectSignal(selectPostsForSelectedUser);
  readonly postsStatus = this.store.selectSignal(selectPostsStatusForSelectedUser);
  readonly postsError = this.store.selectSignal(selectPostsErrorForSelectedUser);

  ngOnInit(): void {
    this.store.dispatch(loadUsers());
  }

  onSelectUser(userId: number): void {
    this.store.dispatch(selectUser({ userId }));
  }

  onCloseDrawer(): void {
    this.store.dispatch(closeDrawer());
  }

  onDrawerOpenedChange(opened: boolean): void {
    if (!opened) {
      this.store.dispatch(closeDrawer());
    }
  }
}
