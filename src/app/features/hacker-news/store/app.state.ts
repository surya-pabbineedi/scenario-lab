import { HackerNewsUiState } from './hacker-news-ui/hacker-news-ui.reducer';
import { HackerNewsState } from './hacker-news/hacker-news.reducer';

export interface AppState {
  hackerNews: HackerNewsState;
  hackerNewsUi: HackerNewsUiState;
}
