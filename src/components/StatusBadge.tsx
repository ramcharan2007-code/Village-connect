import { ISSUE_STATUSES } from '@/lib/constants';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge = ({ status, size = 'md' }: StatusBadgeProps) => {
  const statusInfo = ISSUE_STATUSES.find(s => s.value === status);
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  const statusClasses = {
    submitted: 'status-submitted',
    in_progress: 'status-in-progress',
    resolved: 'status-resolved',
  };

  return (
    <span className={`status-badge ${statusClasses[status as keyof typeof statusClasses] || ''} ${sizeClasses[size]}`}>
      <span>{statusInfo?.icon}</span>
      <span>{statusInfo?.label || status}</span>
    </span>
  );
};
