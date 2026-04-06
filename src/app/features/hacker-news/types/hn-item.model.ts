export type HnItemType = 'job' | 'story' | 'comment' | 'poll' | 'pollopt';

/** Shape returned by https://github.com/HackerNews/API */
export interface HnItem {
  id: number;
  type?: HnItemType;
  by?: string;
  time?: number;
  text?: string;
  kids?: number[];
  url?: string;
  score?: number;
  title?: string;
  descendants?: number;
  deleted?: boolean;
  dead?: boolean;
  parent?: number;
  poll?: number;
  parts?: number[];
}
