import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { forkJoin, of } from 'rxjs';
import { catchError, map, switchMap, withLatestFrom } from 'rxjs/operators';
import { HnStoryFeed } from '../../types/hn-feed.model';
import { HnItem } from '../../types/hn-item.model';
import { HackerNewsApiService } from '../../services/hacker-news-api.service';
import { httpErrorMessage } from '../../utils/http-error-message';
import { selectStory } from '../hacker-news-ui/hacker-news-ui.actions';
import {
  loadStories,
  loadStoriesFailure,
  loadStoriesSuccess,
  loadStoryComments,
  loadStoryCommentsFailure,
  loadStoryCommentsSuccess,
} from './hacker-news.actions';
import { AppState } from '../app.state';
import { selectHackerNewsState } from './hacker-news.selectors';

const STORY_PAGE_SIZE = 30;
const MAX_TOP_LEVEL_COMMENTS = 40;

function filterItemsForFeed(items: (HnItem | null)[], feed: HnStoryFeed): HnItem[] {
  const jobsOnly = feed === 'jobs';
  return items.filter((i): i is HnItem => {
    if (i == null || i.deleted) {
      return false;
    }
    if (jobsOnly) {
      return i.type === 'job';
    }
    return i.type === 'story' || i.type === 'poll';
  });
}

@Injectable()
export class HackerNewsEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(HackerNewsApiService);
  private readonly store = inject(Store<AppState>);

  loadStories$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadStories),
      switchMap(({ feed }) =>
        this.api.getStoryIdsForFeed(feed).pipe(
          switchMap((ids) => {
            const slice = ids.slice(0, STORY_PAGE_SIZE);
            return forkJoin(
              slice.map((id) =>
                this.api.getItem(id).pipe(catchError(() => of(null as HnItem | null))),
              ),
            ).pipe(
              map((items) =>
                loadStoriesSuccess({ feed, stories: filterItemsForFeed(items, feed) }),
              ),
              catchError((err) => of(loadStoriesFailure({ feed, error: httpErrorMessage(err) }))),
            );
          }),
          catchError((err) => of(loadStoriesFailure({ feed, error: httpErrorMessage(err) }))),
        ),
      ),
    ),
  );

  requestCommentsOnSelect$ = createEffect(() =>
    this.actions$.pipe(
      ofType(selectStory),
      map((action) => loadStoryComments({ storyId: action.storyId })),
    ),
  );

  loadStoryComments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadStoryComments),
      withLatestFrom(this.store.select(selectHackerNewsState)),
      switchMap(([{ storyId }, state]) => {
        const story = state.stories.find((s) => s.id === storyId);
        const kidIds = story?.kids?.slice(0, MAX_TOP_LEVEL_COMMENTS) ?? [];
        if (kidIds.length === 0) {
          return of(loadStoryCommentsSuccess({ storyId, comments: [] }));
        }
        return forkJoin(
          kidIds.map((id) =>
            this.api.getItem(id).pipe(catchError(() => of(null as HnItem | null))),
          ),
        ).pipe(
          map((items) =>
            loadStoryCommentsSuccess({
              storyId,
              comments: items.filter(
                (c): c is HnItem => c != null && c.type === 'comment' && !c.deleted,
              ),
            }),
          ),
          catchError((err) =>
            of(loadStoryCommentsFailure({ storyId, error: httpErrorMessage(err) })),
          ),
        );
      }),
    ),
  );
}
