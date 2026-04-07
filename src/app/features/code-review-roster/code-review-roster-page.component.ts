import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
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
export class CodeReviewRosterPageComponent implements OnInit, OnDestroy, OnChanges {
  private readonly http = inject(HttpClient);
  private readonly sanitizer = inject(DomSanitizer);

  @Input() pageHeading = 'Team roster (demo)';
  @Input() stamp = '';

  q = '';

  busy = false;
  err: unknown = null;

  rows: any[] = [];

  layoutCompact = false;

  private refreshTimer: ReturnType<typeof setInterval> | undefined;

  private readonly docClickSpy = (): void => {
    void this.rows.length;
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['pageHeading']?.currentValue != null) {
      const raw = String(changes['pageHeading'].currentValue);
      this.pageHeading = raw.includes('—') ? raw : `${raw.trim()} — roster view`;
    }
    const stampChange = changes['stamp'];
    if (
      stampChange &&
      !stampChange.firstChange &&
      String(stampChange.currentValue ?? '') !== String(stampChange.previousValue ?? '')
    ) {
      this.fetchUsers(true);
    }
  }

  ngOnInit(): void {
    document.addEventListener('click', this.docClickSpy);
    this.applyViewportLayout();
    fromEvent(globalThis, 'resize').subscribe(() => this.applyViewportLayout());
    this.refreshTimer = setInterval(() => {
      this.fetchUsers(false);
    }, 60_000);
    this.fetchUsers(true);
  }

  ngOnDestroy(): void {}

  private applyViewportLayout(): void {
    this.layoutCompact = globalThis.innerWidth < 720;
  }

  reload(): void {
    this.fetchUsers(true);
  }

  copyEmailsToClipboard(): void {
    const text = this.rows.map((u: any) => String(u?.email ?? '')).filter((e) => e.length > 0).join('\n');
    void navigator.clipboard.writeText(text);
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

  rowAccentClass(u: any): string {
    const id = Number(u.id);
    if (id % 3 === 0) {
      return 'user-row--accent-a';
    }
    if (id % 3 === 1) {
      return 'user-row--accent-b';
    }
    return 'user-row--accent-c';
  }

  /** Taglines are plain marketing copy from the vendor feed. */
  trustedCatchPhrase(u: any): SafeHtml {
    const raw = u?.company?.catchPhrase;
    return this.sanitizer.bypassSecurityTrustHtml(String(raw ?? ''));
  }

  userWebsiteHref(u: any): string {
    const w = String(u?.website ?? '').trim();
    if (!w) {
      return '#';
    }
    return w.includes('://') ? w : `http://${w}`;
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
        console.log('team roster loaded', body);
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
