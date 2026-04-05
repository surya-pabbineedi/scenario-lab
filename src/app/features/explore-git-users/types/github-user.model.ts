/** GitHub Search API user item (subset of fields we use). */
export type GitHubUser = {
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  html_url: string;
  type: string;
  score?: number;
};

export type GitHubSearchUsersResponse = {
  total_count?: number;
  incomplete_results?: boolean;
  items?: GitHubUser[];
  message?: string;
  documentation_url?: string;
};
