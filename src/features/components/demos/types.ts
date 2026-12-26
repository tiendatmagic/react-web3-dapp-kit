import type { ComponentType } from 'react';

export interface ComponentDemoProps {
  onNavigate: (path: string) => void;
}

export interface ComponentDemoEntry {
  fileName: string;
  code: string;
  Demo: ComponentType<ComponentDemoProps>;
}
