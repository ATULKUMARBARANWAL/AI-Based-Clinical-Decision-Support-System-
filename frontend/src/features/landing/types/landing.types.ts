export type Service = {
  title: string;
  description: string;
  icon: 'records' | 'assessment' | 'monitoring' | 'reports' | 'review' | 'access';
};
export type Stat = {
  value: string;
  label: string;
};
