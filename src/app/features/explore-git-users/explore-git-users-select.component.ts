import { Component } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { ExploreGitUserAutocompleteComponent } from './explore-git-user-autocomplete.component';
import { GitHubUser } from './types/github-user.model';

@Component({
  selector: 'app-explore-git-users-select',
  imports: [ExploreGitUserAutocompleteComponent, MatChipsModule],
  template: `
    <app-explore-git-user-autocomplete (userSelected)="onUserSelected($event)" />

    @if (selectedUsers.length > 0) {
      <section class="selected" aria-label="Selected GitHub users">
        <h4 class="selected-heading">Selected</h4>
        <mat-chip-set>
          @for (user of selectedUsers; track user.id) {
            <mat-chip>{{ user.login }}</mat-chip>
          }
        </mat-chip-set>
      </section>
    } @else {
      <p class="empty"><em>No users selected yet.</em></p>
    }
  `,
  styles: `
    .selected {
      margin-top: 1.5rem;
    }
    .selected-heading {
      margin: 0 0 0.5rem;
      font-size: 1rem;
      font-weight: 500;
    }
    .empty {
      margin-top: 1rem;
      color: var(--mat-sys-on-surface-variant);
    }
  `,
})
export class ExploreGitUsersSelectComponent {
  selectedUsers: GitHubUser[] = [];

  onUserSelected(user: GitHubUser): void {
    this.selectedUsers = [...this.selectedUsers, user];
  }
}
