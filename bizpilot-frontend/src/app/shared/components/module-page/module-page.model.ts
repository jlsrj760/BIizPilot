import { AppIconName } from '../app-icon/app-icon.component';

export interface ModulePageMetric {
  label: string;
  value: string;
  change: string;
  tone?: 'positive' | 'warning' | 'negative';
}

export interface ModulePageColumn {
  key: string;
  label: string;
}

export interface ModulePageRecord {
  [key: string]: string | number;
}

export interface ModulePageConfig {
  title: string;
  description: string;
  icon: AppIconName;
  searchPlaceholder: string;
  actionLabel: string;
  actionMode?: 'create' | 'export' | 'mark-read' | 'none';
  filters: string[];
  metrics: ModulePageMetric[];
  columns: ModulePageColumn[];
  rows: ModulePageRecord[];
}
