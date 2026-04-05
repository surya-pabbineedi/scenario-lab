import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GitHubSearchUsersResponse } from './types/github-user.model';

@Injectable({ providedIn: 'root' })
export class GitHubUserSearchService {
  private readonly http = inject(HttpClient);

  searchUsers(query: string): Observable<GitHubSearchUsersResponse> {
    const q = encodeURIComponent(query);
    return this.http.get<GitHubSearchUsersResponse>(
      `https://api.github.com/search/users?q=${q}&per_page=20`,
    );
  }
}
