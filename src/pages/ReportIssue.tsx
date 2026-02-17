import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { ReportForm } from '@/components/ReportForm';

const ReportIssue = () => {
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
            <span className="text-3xl">🚨</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Report an Issue
          </h1>
          <p className="text-muted-foreground mt-2">
            Fill the form below to report a civic issue
          </p>
        </div>

        {/* Report Form */}
        <ReportForm />
      </div>
    </div>
  );
};

export default ReportIssue;
