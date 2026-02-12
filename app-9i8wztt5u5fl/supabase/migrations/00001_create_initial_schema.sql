-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create ENUM types
CREATE TYPE public.user_role AS ENUM ('civilian', 'volunteer', 'ngo', 'authority');
CREATE TYPE public.disaster_severity AS ENUM ('low', 'medium', 'high', 'critical');
CREATE TYPE public.disaster_status AS ENUM ('reported', 'verified', 'active', 'resolved');
CREATE TYPE public.task_status AS ENUM ('assigned', 'in_progress', 'completed');
CREATE TYPE public.resource_type AS ENUM ('food', 'water', 'medicine', 'shelter', 'equipment');
CREATE TYPE public.volunteer_skill AS ENUM ('medical', 'rescue', 'logistics', 'communication', 'technical');

-- Profiles table (synced with auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  email TEXT,
  phone TEXT,
  role public.user_role NOT NULL DEFAULT 'civilian',
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Disasters table
CREATE TABLE public.disasters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  severity public.disaster_severity NOT NULL,
  status public.disaster_status NOT NULL DEFAULT 'reported',
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  location_name TEXT,
  image_url TEXT,
  reported_by UUID NOT NULL REFERENCES public.profiles(id),
  verified_by UUID REFERENCES public.profiles(id),
  affected_population INTEGER DEFAULT 0,
  priority_score INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Resources table
CREATE TABLE public.resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type public.resource_type NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0,
  unit TEXT NOT NULL,
  location_name TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  disaster_id UUID REFERENCES public.disasters(id) ON DELETE SET NULL,
  managed_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Volunteers table
CREATE TABLE public.volunteers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  skills public.volunteer_skill[] NOT NULL DEFAULT '{}',
  availability BOOLEAN NOT NULL DEFAULT true,
  location_name TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  experience_years INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(profile_id)
);

-- Tasks table
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status public.task_status NOT NULL DEFAULT 'assigned',
  disaster_id UUID NOT NULL REFERENCES public.disasters(id) ON DELETE CASCADE,
  assigned_to UUID REFERENCES public.volunteers(id) ON DELETE SET NULL,
  assigned_by UUID REFERENCES public.profiles(id),
  priority INTEGER DEFAULT 1,
  deadline TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Alerts table
CREATE TABLE public.alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  disaster_id UUID REFERENCES public.disasters(id) ON DELETE CASCADE,
  severity public.disaster_severity NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  radius_km DECIMAL(10, 2) DEFAULT 10,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_disasters_status ON public.disasters(status);
CREATE INDEX idx_disasters_severity ON public.disasters(severity);
CREATE INDEX idx_disasters_location ON public.disasters(latitude, longitude);
CREATE INDEX idx_disasters_created_at ON public.disasters(created_at DESC);
CREATE INDEX idx_resources_type ON public.resources(type);
CREATE INDEX idx_resources_disaster ON public.resources(disaster_id);
CREATE INDEX idx_tasks_status ON public.tasks(status);
CREATE INDEX idx_tasks_disaster ON public.tasks(disaster_id);
CREATE INDEX idx_tasks_assigned_to ON public.tasks(assigned_to);
CREATE INDEX idx_alerts_created_at ON public.alerts(created_at DESC);
CREATE INDEX idx_volunteers_profile ON public.volunteers(profile_id);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disasters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.volunteers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;

-- Create helper function to check if user is authority
CREATE OR REPLACE FUNCTION is_authority(uid UUID)
RETURNS BOOLEAN LANGUAGE SQL SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role IN ('authority', 'ngo')
  );
$$;

-- Profiles policies
CREATE POLICY "Anyone can view profiles" ON profiles
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id)
  WITH CHECK (role IS NOT DISTINCT FROM (SELECT role FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Authorities can update any profile" ON profiles
  FOR UPDATE TO authenticated USING (is_authority(auth.uid()));

-- Disasters policies
CREATE POLICY "Anyone can view disasters" ON disasters
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can report disasters" ON disasters
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = reported_by);

CREATE POLICY "Authorities can update disasters" ON disasters
  FOR UPDATE TO authenticated USING (is_authority(auth.uid()));

CREATE POLICY "Authorities can delete disasters" ON disasters
  FOR DELETE TO authenticated USING (is_authority(auth.uid()));

-- Resources policies
CREATE POLICY "Anyone can view resources" ON resources
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authorities can manage resources" ON resources
  FOR ALL TO authenticated USING (is_authority(auth.uid()));

-- Volunteers policies
CREATE POLICY "Anyone can view volunteers" ON volunteers
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can register as volunteer" ON volunteers
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users can update own volunteer profile" ON volunteers
  FOR UPDATE TO authenticated USING (auth.uid() = profile_id);

-- Tasks policies
CREATE POLICY "Anyone can view tasks" ON tasks
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authorities can create tasks" ON tasks
  FOR INSERT TO authenticated WITH CHECK (is_authority(auth.uid()));

CREATE POLICY "Authorities can update tasks" ON tasks
  FOR UPDATE TO authenticated USING (is_authority(auth.uid()));

CREATE POLICY "Assigned volunteers can update task status" ON tasks
  FOR UPDATE TO authenticated 
  USING (
    EXISTS (
      SELECT 1 FROM volunteers v 
      WHERE v.id = tasks.assigned_to AND v.profile_id = auth.uid()
    )
  )
  WITH CHECK (
    status IS NOT DISTINCT FROM (SELECT status FROM tasks WHERE id = tasks.id) OR
    status IN ('in_progress', 'completed')
  );

-- Alerts policies
CREATE POLICY "Anyone can view alerts" ON alerts
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authorities can create alerts" ON alerts
  FOR INSERT TO authenticated WITH CHECK (is_authority(auth.uid()));

-- Create trigger function for handle_new_user
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_count INT;
  extracted_username TEXT;
BEGIN
  SELECT COUNT(*) INTO user_count FROM profiles;
  
  -- Extract username from email (remove @miaoda.com)
  extracted_username := REPLACE(NEW.email, '@miaoda.com', '');
  
  INSERT INTO public.profiles (id, username, email, phone, role)
  VALUES (
    NEW.id,
    extracted_username,
    NEW.email,
    NEW.phone,
    CASE WHEN user_count = 0 THEN 'authority'::public.user_role ELSE 'civilian'::public.user_role END
  );
  RETURN NEW;
END;
$$;

-- Create trigger for user confirmation
DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
CREATE TRIGGER on_auth_user_confirmed
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  WHEN (OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL)
  EXECUTE FUNCTION handle_new_user();

-- Create public view for shareable profile info
CREATE VIEW public_profiles AS
  SELECT id, username, full_name, avatar_url, role FROM profiles;