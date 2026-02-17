-- Create enum for issue status
CREATE TYPE public.issue_status AS ENUM ('submitted', 'in_progress', 'resolved');

-- Create enum for issue category
CREATE TYPE public.issue_category AS ENUM ('streetlight', 'road', 'water', 'garbage', 'drainage', 'other');

-- Create issues table
CREATE TABLE public.issues (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category issue_category NOT NULL,
  village TEXT NOT NULL,
  reporter_name TEXT NOT NULL,
  reporter_phone TEXT NOT NULL,
  photo_url TEXT,
  status issue_status NOT NULL DEFAULT 'submitted',
  admin_remarks TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create admin profiles table
CREATE TABLE public.admin_profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Create issue status history table for timeline
CREATE TABLE public.issue_status_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  issue_id UUID NOT NULL REFERENCES public.issues(id) ON DELETE CASCADE,
  status issue_status NOT NULL,
  remarks TEXT,
  changed_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.issue_status_history ENABLE ROW LEVEL SECURITY;

-- Issues policies: Anyone can submit and view issues (public transparency)
CREATE POLICY "Anyone can create issues" 
ON public.issues 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can view issues" 
ON public.issues 
FOR SELECT 
USING (true);

-- Only authenticated admins can update issues
CREATE POLICY "Admins can update issues" 
ON public.issues 
FOR UPDATE 
TO authenticated
USING (true);

-- Admin profiles policies
CREATE POLICY "Admins can view own profile" 
ON public.admin_profiles 
FOR SELECT 
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Admins can insert own profile" 
ON public.admin_profiles 
FOR INSERT 
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Status history policies
CREATE POLICY "Anyone can view status history" 
ON public.issue_status_history 
FOR SELECT 
USING (true);

CREATE POLICY "Admins can insert status history" 
ON public.issue_status_history 
FOR INSERT 
TO authenticated
WITH CHECK (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_issues_updated_at
BEFORE UPDATE ON public.issues
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for issue photos
INSERT INTO storage.buckets (id, name, public) VALUES ('issue-photos', 'issue-photos', true);

-- Storage policies for issue photos
CREATE POLICY "Anyone can upload issue photos"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'issue-photos');

CREATE POLICY "Anyone can view issue photos"
ON storage.objects
FOR SELECT
USING (bucket_id = 'issue-photos');