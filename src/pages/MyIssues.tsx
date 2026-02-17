import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Plus, Loader2, FileX } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Header } from '@/components/Header';
import { IssueCard } from '@/components/IssueCard';
import { useToast } from '@/hooks/use-toast';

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

const MyIssues = () => {
  const { toast } = useToast();
  const [phone, setPhone] = useState(localStorage.getItem('reporter_phone') || '');
  const [issues, setIssues] = useState<Issue[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchIssues = async (phoneNumber: string) => {
    if (!phoneNumber || phoneNumber.length !== 10) {
      toast({
        title: 'Invalid Phone Number',
        description: 'Please enter a valid 10-digit phone number',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      const { data, error } = await supabase
        .from('issues')
        .select('*')
        .eq('reporter_phone', phoneNumber)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setIssues(data || []);
      localStorage.setItem('reporter_phone', phoneNumber);
    } catch (error) {
      console.error('Error fetching issues:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch issues. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (phone && phone.length === 10) {
      fetchIssues(phone);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchIssues(phone);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Back Button */}
        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link to="/" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </Button>

        {/* Page Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
            <span className="text-3xl">📋</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            My Issues
          </h1>
          <p className="text-muted-foreground mt-2">
            Track the status of your reported issues
          </p>
        </div>

        {/* Phone Search */}
        <form onSubmit={handleSearch} className="card-elevated mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="h-12 text-base"
              />
            </div>
            <Button type="submit" className="h-12 px-6" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  Find Issues
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Issues List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : issues.length > 0 ? (
          <div className="space-y-4">
            {issues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        ) : hasSearched ? (
          <div className="card-elevated text-center py-12">
            <FileX className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No Issues Found
            </h3>
            <p className="text-muted-foreground mb-6">
              No issues reported with this phone number yet.
            </p>
            <Button asChild>
              <Link to="/report">
                <Plus className="w-5 h-5 mr-2" />
                Report Your First Issue
              </Link>
            </Button>
          </div>
        ) : (
          <div className="card-elevated text-center py-12">
            <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Enter Your Phone Number
            </h3>
            <p className="text-muted-foreground">
              Enter the phone number you used to report issues
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyIssues;
