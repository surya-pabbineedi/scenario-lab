/** Maps to Hacker News Firebase API list endpoints (see https://github.com/HackerNews/API). */
export type HnStoryFeed = 'top' | 'new' | 'past' | 'jobs';

export function hnFeedFromQueryParam(value: string | null): HnStoryFeed {
  if (value === 'new' || value === 'past' || value === 'jobs') {
    return value;
  }
  return 'top';
}
