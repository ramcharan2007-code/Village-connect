import { useState } from 'react';
import { format } from 'date-fns';
import { X, Loader2, MapPin, Calendar, User, Phone, Save } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { StatusBadge } from './StatusBadge';
import { CategoryBadge } from './CategoryBadge';
import { useToast } from '@/hooks/use-toast';
import { ISSUE_STATUSES } from '@/lib/constants';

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

interface IssueDetailModalProps {
  issue: Issue | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export const IssueDetailModal = ({ issue, isOpen, onClose, onUpdate }: IssueDetailModalProps) => {
  const { toast } = useToast();
  const [status, setStatus] = useState(issue?.status || 'submitted');
  const [remarks, setRemarks] = useState(issue?.admin_remarks || '');
  const [isUpdating, setIsUpdating] = useState(false);

  // Reset state when issue changes
  useState(() => {
    if (issue) {
      setStatus(issue.status);
      setRemarks(issue.admin_remarks || '');
    }
  });

  const handleUpdate = async () => {
    if (!issue) return;

    setIsUpdating(true);
    try {
      // Update issue
      const { error: updateError } = await supabase
        .from('issues')
        .update({
          status: status as "submitted" | "in_progress" | "resolved",
          admin_remarks: remarks,
        })
        .eq('id', issue.id);

      if (updateError) throw updateError;

      // Add to status history
      const { data: { user } } = await supabase.auth.getUser();
      
      await supabase.from('issue_status_history').insert([{
        issue_id: issue.id,
        status: status as "submitted" | "in_progress" | "resolved",
        remarks: remarks,
        changed_by: user?.id,
      }]);

      toast({
        title: '✅ Issue Updated',
        description: 'Status and remarks have been saved',
      });

      onUpdate();
    } catch (error) {
      console.error('Error updating issue:', error);
      toast({
        title: 'Error',
        description: 'Failed to update issue',
        variant: 'destructive',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  if (!issue) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-start justify-between gap-4">
            <span className="text-xl">{issue.title}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status and Category */}
          <div className="flex flex-wrap gap-2">
            <CategoryBadge category={issue.category} />
            <StatusBadge status={issue.status} />
          </div>

          {/* Photo */}
          {issue.photo_url && (
            <img 
              src={issue.photo_url} 
              alt="Issue" 
              className="w-full max-h-64 object-cover rounded-xl border border-border"
            />
          )}

          {/* Description */}
          <div>
            <h4 className="font-semibold text-foreground mb-2">Description</h4>
            <p className="text-muted-foreground">{issue.description}</p>
          </div>

          {/* Meta info */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{issue.village}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{format(new Date(issue.created_at), 'dd MMM yyyy, HH:mm')}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="w-4 h-4" />
              <span>{issue.reporter_name}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4" />
              <span>{issue.reporter_phone}</span>
            </div>
          </div>

          {/* Admin Actions */}
          <div className="border-t border-border pt-6 space-y-4">
            <h4 className="font-semibold text-foreground">Update Status</h4>
            
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ISSUE_STATUSES.map(s => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.icon} {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Admin Remarks / Resolution Notes</Label>
              <Textarea
                placeholder="Add remarks or resolution notes..."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                rows={4}
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={handleUpdate} disabled={isUpdating} className="flex-1">
                {isUpdating ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Save Changes
              </Button>
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
