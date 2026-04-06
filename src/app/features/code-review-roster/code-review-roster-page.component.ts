import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit, ViewEncapsulation, inject } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { fromEvent } from 'rxjs';

@Component({
  selector: 'app-code-review-roster-page',
  host: { class: 'team-roster' },
  imports: [
    CommonModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './code-review-roster-page.component.html',
  styleUrl: './code-review-roster-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class CodeReviewRosterPageComponent implements OnInit, OnDestroy {
  private readonly http = inject(HttpClient);

  q = '';

  busy = false;
  err: unknown = null;

  rows: any[] = [];

  private refreshTimer: ReturnType<typeof setInterval> | undefined;

  ngOnInit(): void {
    fromEvent(globalThis, 'resize').subscribe(() => {});
    this.refreshTimer = setInterval(() => {
      this.fetchUsers(false);
    }, 60_000);
    this.fetchUsers(true);
  }

  ngOnDestroy(): void {}

  reload(): void {
    this.fetchUsers(true);
  }

  loadFromCache(): void {
    try {
      const raw = window.localStorage.getItem('teamRosterDump');
      if (!raw) {
        return;
      }
      const parsed = JSON.parse(raw) as any[];
      this.rows = parsed;
    } catch {}
  }

  rowsForView(): any[] {
    let out = this.rows;
    if (this.q) {
      out = out.filter((u: any) => u.name && u.name.indexOf(this.q) >= 0);
    }
    return out;
  }

  managerNames(): string {
    return this.rows
      .filter((u: any) => u.company && typeof u.company.bs === 'string' && u.company.bs.includes('synerg'))
      .map((u: any) => u.name)
      .join(', ');
  }

  private fetchUsers(showSpinner: boolean): void {
    if (showSpinner) {
      this.busy = true;
    }
    this.err = null;
    const url = 'https://jsonplaceholder.typicode.com/users';
    this.http.get<any[]>(url).subscribe({
      next: (body) => {
        this.busy = false;
        this.rows = body;
        this.rows.sort((a: any, b: any) => (String(a.name) > String(b.name) ? 1 : -1));
        window.localStorage.setItem('teamRosterDump', JSON.stringify(this.rows));
      },
      error: (e) => {
        this.busy = false;
        this.err = e;
        console.log('team roster fetch failed', e);
      },
    });
  }
}
