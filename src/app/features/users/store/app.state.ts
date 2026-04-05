import { UsersUiState } from './users-ui/users-ui.reducer';
import { UsersState } from './users/users.reducer';

export interface AppState {
  users: UsersState;
  usersUi: UsersUiState;
}
