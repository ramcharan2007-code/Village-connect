export const ISSUE_CATEGORIES = [
  { value: 'streetlight', label: 'Streetlight', icon: '💡' },
  { value: 'road', label: 'Road', icon: '🛣️' },
  { value: 'water', label: 'Water', icon: '💧' },
  { value: 'garbage', label: 'Garbage', icon: '🗑️' },
  { value: 'drainage', label: 'Drainage', icon: '🌊' },
  { value: 'other', label: 'Other', icon: '📋' },
] as const;

export const ISSUE_STATUSES = [
  { value: 'submitted', label: 'Submitted', icon: '📝' },
  { value: 'in_progress', label: 'In Progress', icon: '🔧' },
  { value: 'resolved', label: 'Resolved', icon: '✅' },
] as const;

export const VILLAGES = [
  'Village 1',
  'Village 2',
  'Village 3',
  'Village 4',
  'Village 5',
] as const;

export type IssueCategory = typeof ISSUE_CATEGORIES[number]['value'];
export type IssueStatus = typeof ISSUE_STATUSES[number]['value'];
