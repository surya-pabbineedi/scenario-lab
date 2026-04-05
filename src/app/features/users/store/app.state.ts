import { UiState } from './ui/ui.reducer';
import { UsersState } from './users/users.reducer';

export interface AppState {
  users: UsersState;
  ui: UiState;
}
