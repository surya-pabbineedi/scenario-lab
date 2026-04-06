import { DatePipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDrawer, MatDrawerContainer, MatDrawerContent } from '@angular/material/sidenav';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { hnFeedFromQueryParam } from '../types/hn-feed.model';
import { AppState } from '../store/app.state';
import { closeDrawer, selectStory } from '../store/hacker-news-ui/hacker-news-ui.actions';
import { selectDrawerOpen, selectSelectedStoryId } from '../store/hacker-news-ui/hacker-news-ui.selectors';
import { loadStories } from '../store/hacker-news/hacker-news.actions';
import {
  selectActiveFeed,
  selectCommentsErrorForSelectedStory,
  selectCommentsForSelectedStory,
  selectCommentsStatusForSelectedStory,
  selectSelectedStory,
  selectStoriesList,
  selectStoriesListError,
  selectStoriesListStatus,
} from '../store/hacker-news/hacker-news.selectors';

@Component({
  selector: 'app-hacker-news-page',
  host: { class: 'hn-page' },
  imports: [
    DatePipe,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatListModule,
    MatProgressSpinnerModule,
    MatDrawerContainer,
    MatDrawer,
    MatDrawerContent,
  ],
  templateUrl: './hacker-news-page.component.html',
  styleUrl: './hacker-news-page.component.scss',
})
export class HackerNewsPageComponent implements OnInit {
  private readonly store = inject(Store<AppState>);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly route = inject(ActivatedRoute);

  readonly stories = this.store.selectSignal(selectStoriesList);
  readonly listStatus = this.store.selectSignal(selectStoriesListStatus);
  readonly listError = this.store.selectSignal(selectStoriesListError);
  readonly activeFeed = this.store.selectSignal(selectActiveFeed);
  readonly drawerOpen = this.store.selectSignal(selectDrawerOpen);
  readonly selectedStory = this.store.selectSignal(selectSelectedStory);
  readonly selectedStoryId = this.store.selectSignal(selectSelectedStoryId);
  readonly comments = this.store.selectSignal(selectCommentsForSelectedStory);
  readonly commentsStatus = this.store.selectSignal(selectCommentsStatusForSelectedStory);
  readonly commentsError = this.store.selectSignal(selectCommentsErrorForSelectedStory);

  readonly ledeText = computed(() => {
    switch (this.activeFeed()) {
      case 'new':
        return 'New stories from the official Firebase API (first 30 after load).';
      case 'past':
        return 'Best stories from the official Firebase API — the public API has no dated “past” feed, so this uses beststories (first 30 after load).';
      case 'jobs':
        return 'Job posts from the official Firebase API (first 30 after load).';
      default:
        return 'Top stories from the official Firebase API (first 30 after load).';
    }
  });

  ngOnInit(): void {
    const feed = hnFeedFromQueryParam(this.route.snapshot.queryParamMap.get('feed'));
    this.store.dispatch(loadStories({ feed }));
  }

  onSelectStory(storyId: number): void {
    this.store.dispatch(selectStory({ storyId }));
  }

  onCloseDrawer(): void {
    this.store.dispatch(closeDrawer());
  }

  onDrawerOpenedChange(opened: boolean): void {
    if (!opened) {
      this.store.dispatch(closeDrawer());
    }
  }

  safeHtml(html: string | undefined): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html ?? '');
  }
}
