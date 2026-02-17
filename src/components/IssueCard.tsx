import { format } from 'date-fns';
import { MapPin, Calendar, User, Phone } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { CategoryBadge } from './CategoryBadge';

interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  village: string;
  reporter_name: string;
  reporter_phone: string;
  photo_url?: string;
  status: string;
  admin_remarks?: string;
  created_at: string;
  updated_at: string;
}

interface IssueCardProps {
  issue: Issue;
  showReporterInfo?: boolean;
  onClick?: () => void;
}

export const IssueCard = ({ issue, showReporterInfo = false, onClick }: IssueCardProps) => {
  return (
    <div 
      className="card-elevated hover:shadow-lg transition-shadow cursor-pointer animate-fade-in"
      onClick={onClick}
    >
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-bold text-foreground">{issue.title}</h3>
            <div className="flex flex-wrap gap-2">
              <CategoryBadge category={issue.category} />
              <StatusBadge status={issue.status} />
            </div>
          </div>
          {issue.photo_url && (
            <img 
              src={issue.photo_url} 
              alt="Issue" 
              className="w-20 h-20 object-cover rounded-lg border border-border"
            />
          )}
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-sm line-clamp-2">{issue.description}</p>

        {/* Meta info */}
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            <span>{issue.village}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{format(new Date(issue.created_at), 'dd MMM yyyy')}</span>
          </div>
        </div>

        {/* Reporter info (for admin view) */}
        {showReporterInfo && (
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground pt-2 border-t border-border">
            <div className="flex items-center gap-1.5">
              <User className="w-4 h-4" />
              <span>{issue.reporter_name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-4 h-4" />
              <span>{issue.reporter_phone}</span>
            </div>
          </div>
        )}

        {/* Admin remarks */}
        {issue.admin_remarks && (
          <div className="bg-muted/50 rounded-lg p-3 mt-2">
            <p className="text-xs font-semibold text-muted-foreground mb-1">Admin Remarks:</p>
            <p className="text-sm text-foreground">{issue.admin_remarks}</p>
          </div>
        )}
      </div>
    </div>
  );
};
