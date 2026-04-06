import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { ActivatedRoute } from '@angular/router';
import { provideRouter } from '@angular/router';
import { Store } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import type { HnStoryFeed } from '../types/hn-feed.model';
import { closeDrawer, selectStory } from '../store/hacker-news-ui/hacker-news-ui.actions';
import { loadStories } from '../store/hacker-news/hacker-news.actions';
import { initialHackerNewsUiState } from '../store/hacker-news-ui/hacker-news-ui.reducer';
import { initialHackerNewsState } from '../store/hacker-news/hacker-news.reducer';
import { HackerNewsPageComponent } from './hacker-news-page.component';

function activatedRouteWithFeed(feed: string | null) {
  return {
    snapshot: {
      queryParamMap: {
        get: (key: string) => (key === 'feed' ? feed : null),
      },
    },
  };
}

async function createComponent(options?: {
  feedQuery?: string | null;
  activeFeed?: HnStoryFeed;
}) {
  TestBed.resetTestingModule();
  const hackerNews = {
    ...initialHackerNewsState,
    ...(options?.activeFeed != null ? { activeFeed: options.activeFeed } : {}),
  };
  await TestBed.configureTestingModule({
    imports: [HackerNewsPageComponent],
    providers: [
      provideRouter([]),
      provideNoopAnimations(),
      provideMockStore({
        initialState: {
          hackerNews,
          hackerNewsUi: { ...initialHackerNewsUiState },
        },
      }),
      { provide: ActivatedRoute, useValue: activatedRouteWithFeed(options?.feedQuery ?? null) },
    ],
  }).compileComponents();
  return TestBed.createComponent(HackerNewsPageComponent);
}

describe('HackerNewsPageComponent', () => {
  describe('.ngOnInit', () => {
    it('dispatches loadStories using the feed query param (default top)', async () => {
      const fixture = await createComponent();
      const store = TestBed.inject(Store);
      const dispatchSpy = vi.spyOn(store, 'dispatch');

      fixture.componentInstance.ngOnInit();

      expect(dispatchSpy).toHaveBeenCalledWith(loadStories({ feed: 'top' }));
    });

    it('dispatches loadStories for new when query param is new', async () => {
      const fixture = await createComponent({ feedQuery: 'new' });
      const store = TestBed.inject(Store);
      const dispatchSpy = vi.spyOn(store, 'dispatch');

      fixture.componentInstance.ngOnInit();

      expect(dispatchSpy).toHaveBeenCalledWith(loadStories({ feed: 'new' }));
    });

    it('maps past and jobs query params to the correct feed', async () => {
      for (const feed of ['past', 'jobs'] as const) {
        const fixture = await createComponent({ feedQuery: feed });
        const store = TestBed.inject(Store);
        const dispatchSpy = vi.spyOn(store, 'dispatch');

        fixture.componentInstance.ngOnInit();

        expect(dispatchSpy).toHaveBeenCalledWith(loadStories({ feed }));
      }
    });

    it('treats an unknown feed query as top', async () => {
      const fixture = await createComponent({ feedQuery: 'not-a-real-feed' });
      const store = TestBed.inject(Store);
      const dispatchSpy = vi.spyOn(store, 'dispatch');

      fixture.componentInstance.ngOnInit();

      expect(dispatchSpy).toHaveBeenCalledWith(loadStories({ feed: 'top' }));
    });
  });

  it('dispatches loadStories on first detectChanges (default top)', async () => {
    const fixture = await createComponent();
    const store = TestBed.inject(Store);
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    fixture.detectChanges();

    expect(dispatchSpy).toHaveBeenCalledWith(loadStories({ feed: 'top' }));
  });

  it('dispatches loadStories on first detectChanges when query param is new', async () => {
    const fixture = await createComponent({ feedQuery: 'new' });
    const store = TestBed.inject(Store);
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    fixture.detectChanges();

    expect(dispatchSpy).toHaveBeenCalledWith(loadStories({ feed: 'new' }));
  });

  it('dispatches selectStory when onSelectStory is called', async () => {
    const fixture = await createComponent();
    const store = TestBed.inject(Store);
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    fixture.detectChanges();
    dispatchSpy.mockClear();

    fixture.componentInstance.onSelectStory(42);

    expect(dispatchSpy).toHaveBeenCalledWith(selectStory({ storyId: 42 }));
  });

  it('dispatches closeDrawer when onCloseDrawer is called', async () => {
    const fixture = await createComponent();
    const store = TestBed.inject(Store);
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    fixture.detectChanges();
    dispatchSpy.mockClear();

    fixture.componentInstance.onCloseDrawer();

    expect(dispatchSpy).toHaveBeenCalledWith(closeDrawer());
  });

  it('dispatches closeDrawer when drawer reports closed', async () => {
    const fixture = await createComponent();
    const store = TestBed.inject(Store);
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    fixture.detectChanges();
    dispatchSpy.mockClear();

    fixture.componentInstance.onDrawerOpenedChange(false);

    expect(dispatchSpy).toHaveBeenCalledWith(closeDrawer());
  });

  it('does not dispatch when drawer reports opened', async () => {
    const fixture = await createComponent();
    const store = TestBed.inject(Store);
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    fixture.detectChanges();
    dispatchSpy.mockClear();

    fixture.componentInstance.onDrawerOpenedChange(true);

    expect(dispatchSpy).not.toHaveBeenCalled();
  });

  it('ledeText reflects active feed from the store', async () => {
    const fixture = await createComponent({ activeFeed: 'jobs' });
    fixture.detectChanges();

    expect(fixture.componentInstance.ledeText()).toContain('Job posts');
  });

  it('safeHtml wraps content for innerHTML binding', async () => {
    const fixture = await createComponent();
    fixture.detectChanges();

    const safe = fixture.componentInstance.safeHtml('<p>hi</p>');
    expect(safe).toBeDefined();
  });
});
