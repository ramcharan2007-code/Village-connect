import { Link } from 'react-router-dom';
import { AlertCircle, FileText, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
              <AlertCircle className="w-4 h-4" />
              <span>Report Issues in Your Village</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground leading-tight">
              Help Build a
              <span className="text-primary block">Better Village</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Report civic issues like broken streetlights, damaged roads, water leakage, 
              and more. Your voice matters in making our community better.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="btn-hero">
                <Link to="/report">
                  🚨 Report an Issue
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-6 text-lg">
                <Link to="/my-issues">
                  <FileText className="w-5 h-5 mr-2" />
                  Track My Issues
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: '1',
                icon: '📝',
                title: 'Report Issue',
                description: 'Fill a simple form with issue details and photo',
              },
              {
                step: '2',
                icon: '🔍',
                title: 'Authority Reviews',
                description: 'Local officials review and take action',
              },
              {
                step: '3',
                icon: '✅',
                title: 'Issue Resolved',
                description: 'Track progress until the issue is fixed',
              },
            ].map((item, index) => (
              <div 
                key={index}
                className="card-elevated text-center space-y-4 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto text-3xl">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">
                    Step {item.step}
                  </span>
                  <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
            What Can You Report?
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {[
              { icon: '💡', label: 'Streetlight', color: 'bg-category-streetlight/15 text-category-streetlight' },
              { icon: '🛣️', label: 'Road', color: 'bg-category-road/15 text-category-road' },
              { icon: '💧', label: 'Water', color: 'bg-category-water/15 text-category-water' },
              { icon: '🗑️', label: 'Garbage', color: 'bg-category-garbage/15 text-category-garbage' },
              { icon: '🌊', label: 'Drainage', color: 'bg-category-drainage/15 text-category-drainage' },
              { icon: '📋', label: 'Other', color: 'bg-category-other/15 text-category-other' },
            ].map((cat, index) => (
              <div 
                key={index}
                className={`rounded-2xl p-6 text-center ${cat.color} transition-transform hover:scale-105`}
              >
                <span className="text-3xl block mb-2">{cat.icon}</span>
                <span className="font-semibold text-sm">{cat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            Rural Civic Issue Reporting System • Connecting Villages with Authorities
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
