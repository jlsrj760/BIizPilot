import { Component, Input, OnChanges, computed, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { AppIconComponent } from '../app-icon/app-icon.component';
import { ModulePageConfig, ModulePageRecord } from './module-page.model';

@Component({
  selector: 'app-module-page',
  imports: [AppIconComponent, MatButtonModule, MatCardModule],
  templateUrl: './module-page.component.html',
  styleUrl: './module-page.component.css'
})
export class ModulePageComponent implements OnChanges {
  @Input({ required: true }) config!: ModulePageConfig;

  protected readonly query = signal('');
  protected readonly activeFilter = signal('All');
  protected readonly pageIndex = signal(0);
  protected readonly pageSize = 7;
  protected readonly createDialogOpen = signal(false);
  protected readonly draft = signal<ModulePageRecord>({});
  protected readonly records = signal<ModulePageRecord[]>([]);
  protected readonly feedback = signal('');

  protected readonly matchingRows = computed(() => {
    const term = this.query().trim().toLowerCase();
    const filter = this.activeFilter();

    return (this.records().length ? this.records() : this.config.rows).filter((row) => {
      const matchesQuery =
        !term || Object.values(row).some((value) => String(value).toLowerCase().includes(term));
      const matchesFilter =
        filter === 'All' ||
        Object.values(row).some((value) => String(value).toLowerCase() === filter.toLowerCase());
      return matchesQuery && matchesFilter;
    });
  });

  protected readonly visibleRows = computed(() =>
    this.matchingRows().slice(this.pageIndex() * this.pageSize, (this.pageIndex() + 1) * this.pageSize)
  );

  protected readonly pageCount = computed(() =>
    Math.max(1, Math.ceil(this.matchingRows().length / this.pageSize))
  );

  ngOnChanges(): void {
    this.query.set('');
    this.activeFilter.set('All');
    this.pageIndex.set(0);
    this.createDialogOpen.set(false);
    this.draft.set({});
    this.records.set([]);
    this.feedback.set('');
  }

  protected updateSearch(event: Event): void {
    const input = event.target;
    if (input instanceof HTMLInputElement) {
      this.query.set(input.value);
      this.pageIndex.set(0);
    }
  }

  protected selectFilter(filter: string): void {
    this.activeFilter.set(filter);
    this.pageIndex.set(0);
  }

  protected previousPage(): void {
    this.pageIndex.update((page) => Math.max(0, page - 1));
  }

  protected nextPage(): void {
    this.pageIndex.update((page) => Math.min(this.pageCount() - 1, page + 1));
  }

  protected openCreateDialog(): void {
    this.draft.set(Object.fromEntries(this.config.columns.map((column) => [column.key, ''])));
    this.createDialogOpen.set(true);
  }

  protected runAction(): void {
    switch (this.config.actionMode ?? 'create') {
      case 'none':
        return;
      case 'export':
        this.exportRecords();
        return;
      case 'mark-read':
        this.records.set((this.records().length ? this.records() : this.config.rows).map((row) => ({
          ...row,
          status: 'Read'
        })));
        this.feedback.set('All notifications marked as read.');
        return;
      default:
        this.openCreateDialog();
    }
  }

  protected closeCreateDialog(): void {
    this.createDialogOpen.set(false);
  }

  protected updateDraft(key: string, event: Event): void {
    const input = event.target;
    if (input instanceof HTMLInputElement) {
      this.draft.update((draft) => ({ ...draft, [key]: input.value }));
    }
  }

  protected createRecord(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const firstColumn = this.config.columns[0];
    if (!firstColumn || !String(draft[firstColumn.key] ?? '').trim()) {
      return;
    }

    const existingRecords = this.records().length ? this.records() : this.config.rows;
    this.records.set([
      ...existingRecords,
      {
        ...draft,
        ...Object.fromEntries(
          this.config.columns
            .filter((column) => !String(draft[column.key] ?? '').trim())
            .map((column) => [column.key, '—'])
        )
      }
    ]);
    this.query.set('');
    this.activeFilter.set('All');
    this.pageIndex.set(Math.floor((this.records().length - 1) / this.pageSize));
    this.createDialogOpen.set(false);
  }

  private exportRecords(): void {
    const headings = this.config.columns.map((column) => column.label);
    const values = (this.records().length ? this.records() : this.config.rows).map((row) =>
      this.config.columns.map((column) => String(row[column.key] ?? ''))
    );
    const csv = [headings, ...values]
      .map((row) =>
        row.map((value) => {
          const safeValue = /^[\u0000-\u0020]*[=+\-@]/.test(value) ? `'${value}` : value;
          return `"${safeValue.replaceAll('"', '""')}"`;
        }).join(',')
      )
      .join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${this.config.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    this.feedback.set('Report exported as CSV.');
  }

  protected cellValue(row: ModulePageRecord, key: string): string {
    return String(row[key] ?? '—');
  }

  protected isStatusColumn(key: string): boolean {
    return /status|state|payment/i.test(key);
  }

  protected statusClass(value: string): string {
    const normalized = value.toLowerCase();
    if (/\b(overdue|cancelled|out of stock|inactive|rejected|critical)\b/.test(normalized)) {
      return 'status-negative';
    }
    if (/\b(pending|processing|low stock|draft|partial|review|unread)\b/.test(normalized)) {
      return 'status-warning';
    }
    if (/\b(paid|active|completed|received|in stock|approved|delivered|healthy)\b/.test(normalized)) {
      return 'status-positive';
    }
    return 'status-neutral';
  }
}
