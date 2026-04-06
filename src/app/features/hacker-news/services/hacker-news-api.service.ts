import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HnStoryFeed } from '../types/hn-feed.model';
import { HnItem } from '../types/hn-item.model';

const FEED_PATH: Record<HnStoryFeed, string> = {
  top: 'topstories',
  new: 'newstories',
  /** API has no dated “past” list; `beststories` is the closest curated feed. */
  past: 'beststories',
  jobs: 'jobstories',
};

@Injectable({ providedIn: 'root' })
export class HackerNewsApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://hacker-news.firebaseio.com/v0';

  getStoryIdsForFeed(feed: HnStoryFeed): Observable<number[]> {
    const path = FEED_PATH[feed];
    return this.http.get<number[]>(`${this.baseUrl}/${path}.json`);
  }

  getItem(id: number): Observable<HnItem | null> {
    return this.http.get<HnItem | null>(`${this.baseUrl}/item/${id}.json`);
  }
}
