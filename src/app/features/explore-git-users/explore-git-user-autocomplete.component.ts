import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { catchError, filter, map, mergeMap, Observable, of, tap } from 'rxjs';
import { GitHubUserSearchService } from './github-user-search.service';
import { GitHubUser } from './types/github-user.model';

/**
 * Intentionally mirrors the broken flow from
 * [angular-perks](https://github.com/surya-pabbineedi/angular-perks) so candidates can fix it.
 * See the copy on Explore Git users for the goals.
 */
@Component({
  selector: 'app-explore-git-user-autocomplete',
  host: { class: 'git-user-autocomplete' },
  imports: [
    ReactiveFormsModule,
    AsyncPipe,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatIconModule,
  ],
  template: `
    <mat-form-field class="git-user-autocomplete__field" appearance="fill">
      <mat-label>Search users</mat-label>
      <input
        type="text"
        placeholder="Start typing a GitHub username"
        matInput
        [formControl]="userFormControl"
        [matAutocomplete]="auto"
      />
      <div matSuffix class="git-user-autocomplete__suffix">
        @if (searchingUsers) {
          <mat-spinner [diameter]="25" />
        }
        @if (noUsersMatched || failedToSearchUsers) {
          <mat-icon
            class="git-user-autocomplete__icon"
            [class.git-user-autocomplete__icon--error]="failedToSearchUsers"
          >error</mat-icon>
        }
      </div>
      <mat-autocomplete
        autoActiveFirstOption
        #auto="matAutocomplete"
        [displayWith]="displayUser"
        (optionSelected)="onOptionSelected($event.option.value)"
      >
        @for (option of optionsFromAsync(filteredUsers$ | async); track option.id) {
          <mat-option [value]="option">{{ option.login }}</mat-option>
        }
      </mat-autocomplete>
    </mat-form-field>
  `,
  styles: `
    .git-user-autocomplete__field {
      padding-top: 1rem;
      width: 100%;
      max-width: 36rem;
    }
    .git-user-autocomplete__suffix {
      display: flex;
      align-items: center;
    }
    .git-user-autocomplete__icon--error {
      color: var(--mat-sys-error);
    }
  `,
})
export class ExploreGitUserAutocompleteComponent implements OnInit {
  private readonly github = inject(GitHubUserSearchService);

  /** Should fire when the user picks a row — wiring this up is part of the exercise. */
  readonly userSelected = output<GitHubUser>();

  readonly userFormControl = new FormControl<string>('', { nonNullable: true });

  /** Emits arrays or, on some error paths, a non-array shape from the legacy pipe. */
  filteredUsers$!: Observable<unknown>;

  searchingUsers = false;
  failedToSearchUsers = false;
  noUsersMatched = false;

  readonly displayUser = (value: GitHubUser | string | null): string =>
    value && typeof value === 'object' ? value.login : '';

  ngOnInit(): void {
    this.filteredUsers$ = this.userFormControl.valueChanges.pipe(
      filter((value) => typeof value === 'string' && !!value),
      map((value) => value.trim()),
      tap(() => {
        this.failedToSearchUsers = false;
        this.searchingUsers = true;
      }),
      mergeMap((value) =>
        this.github.searchUsers(value).pipe(
          filter((response) => {
            if (response.message) {
              this.failedToSearchUsers = true;
            }
            return !!response.items;
          }),
          map((response) => response.items!),
          tap(() => {
            this.searchingUsers = false;
          }),
          map((users) => {
            if (users.length === 0) {
              this.noUsersMatched = true;
            }
            return users;
          }),
          map((users) => this.filterByLogin(users, value)),
          catchError(() => {
            this.failedToSearchUsers = true;
            return of({ items: [] as GitHubUser[] });
          }),
        ),
      ),
    );
  }

  /**
   * Keeps the template from breaking when the stream emits a non-array (legacy error shape).
   * Candidates can remove this once the observable always emits `GitHubUser[]`.
   */
  optionsFromAsync(raw: unknown): GitHubUser[] {
    if (Array.isArray(raw)) {
      return raw;
    }
    if (raw && typeof raw === 'object' && 'items' in raw) {
      const items = (raw as { items?: GitHubUser[] }).items;
      return Array.isArray(items) ? items : [];
    }
    return [];
  }

  onOptionSelected(user: GitHubUser): void {
    this.userFormControl.reset('');
  }

  private filterByLogin(users: GitHubUser[], value: string): GitHubUser[] {
    const q = value.toLowerCase();
    return users.filter((u) => u.login.toLowerCase().includes(q));
  }
}
