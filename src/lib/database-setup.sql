-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table (extends Supabase auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  user_type TEXT NOT NULL CHECK (user_type IN ('citizen', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create issues table
CREATE TABLE public.issues (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  priority TEXT NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
  status TEXT NOT NULL CHECK (status IN ('reported', 'in_progress', 'resolved', 'closed')) DEFAULT 'reported',
  location_lat DECIMAL(10, 8) NOT NULL,
  location_lng DECIMAL(11, 8) NOT NULL,
  address TEXT NOT NULL,
  photo_url TEXT,
  voice_note_url TEXT,
  reported_by UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  assigned_to UUID REFERENCES public.users(id) ON DELETE SET NULL,
  department TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  resolved_at TIMESTAMP WITH TIME ZONE
);

-- Create issue_updates table for tracking status changes
CREATE TABLE public.issue_updates (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  issue_id UUID REFERENCES public.issues(id) ON DELETE CASCADE NOT NULL,
  status TEXT NOT NULL,
  comment TEXT,
  updated_by UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) 
VALUES 
  ('issue-photos', 'issue-photos', true),
  ('voice-notes', 'voice-notes', true);

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.issue_updates ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view their own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all users" ON public.users
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- RLS Policies for issues table
CREATE POLICY "Users can view their own issues" ON public.issues
  FOR SELECT USING (
    reported_by = auth.uid() OR 
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "Citizens can create issues" ON public.issues
  FOR INSERT WITH CHECK (reported_by = auth.uid());

CREATE POLICY "Admins can update issues" ON public.issues
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "Admins can delete issues" ON public.issues
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- RLS Policies for issue_updates table
CREATE POLICY "Users can view updates for their issues" ON public.issue_updates
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.issues 
      WHERE id = issue_id AND (
        reported_by = auth.uid() OR
        EXISTS (
          SELECT 1 FROM public.users 
          WHERE users.id = auth.uid() AND user_type = 'admin'
        )
      )
    )
  );

CREATE POLICY "Admins can create issue updates" ON public.issue_updates
  FOR INSERT WITH CHECK (
    updated_by = auth.uid() AND
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- Storage policies
CREATE POLICY "Users can upload issue photos" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'issue-photos');

CREATE POLICY "Users can view issue photos" ON storage.objects
  FOR SELECT USING (bucket_id = 'issue-photos');

CREATE POLICY "Users can upload voice notes" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'voice-notes');

CREATE POLICY "Users can view voice notes" ON storage.objects
  FOR SELECT USING (bucket_id = 'voice-notes');

-- Function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, first_name, last_name, phone, user_type)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'first_name',
    NEW.raw_user_meta_data->>'last_name',
    NEW.raw_user_meta_data->>'phone',
    NEW.raw_user_meta_data->>'user_type'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function on user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at 
  BEFORE UPDATE ON public.users 
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_issues_updated_at 
  BEFORE UPDATE ON public.issues 
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_issues_reported_by ON public.issues(reported_by);
CREATE INDEX idx_issues_status ON public.issues(status);
CREATE INDEX idx_issues_category ON public.issues(category);
CREATE INDEX idx_issues_created_at ON public.issues(created_at);
CREATE INDEX idx_issue_updates_issue_id ON public.issue_updates(issue_id);

-- Insert sample admin user (replace with your actual admin credentials)
-- Note: You'll need to create this user through Supabase Auth first, then update the user_type
-- UPDATE public.users SET user_type = 'admin' WHERE email = 'admin@civicreport.com';