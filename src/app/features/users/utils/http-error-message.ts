import { HttpErrorResponse } from '@angular/common/http';

export function httpErrorMessage(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    const body = err.error;
    if (typeof body === 'object' && body !== null && 'message' in body) {
      return String((body as { message: string }).message);
    }
    return err.message || 'Request failed';
  }
  if (err instanceof Error) {
    return err.message;
  }
  return 'Request failed';
}
