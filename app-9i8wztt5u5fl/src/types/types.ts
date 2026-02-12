// Database types matching Supabase schema

export type UserRole = 'civilian' | 'volunteer' | 'ngo' | 'authority';
export type DisasterSeverity = 'low' | 'medium' | 'high' | 'critical';
export type DisasterStatus = 'reported' | 'verified' | 'active' | 'resolved';
export type TaskStatus = 'assigned' | 'in_progress' | 'completed';
export type ResourceType = 'food' | 'water' | 'medicine' | 'shelter' | 'equipment';
export type VolunteerSkill = 'medical' | 'rescue' | 'logistics' | 'communication' | 'technical';

export interface Profile {
  id: string;
  username: string;
  email: string | null;
  phone: string | null;
  role: UserRole;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Disaster {
  id: string;
  title: string;
  description: string;
  severity: DisasterSeverity;
  status: DisasterStatus;
  latitude: number;
  longitude: number;
  location_name: string | null;
  image_url: string | null;
  reported_by: string;
  verified_by: string | null;
  affected_population: number;
  priority_score: number;
  created_at: string;
  updated_at: string;
  reporter?: Profile;
}

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  quantity: number;
  unit: string;
  location_name: string | null;
  latitude: number | null;
  longitude: number | null;
  disaster_id: string | null;
  managed_by: string | null;
  created_at: string;
  updated_at: string;
  disaster?: Disaster;
  manager?: Profile;
}

export interface Volunteer {
  id: string;
  profile_id: string;
  skills: VolunteerSkill[];
  availability: boolean;
  location_name: string | null;
  latitude: number | null;
  longitude: number | null;
  experience_years: number;
  created_at: string;
  updated_at: string;
  profile?: Profile;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  disaster_id: string;
  assigned_to: string | null;
  assigned_by: string | null;
  priority: number;
  deadline: string | null;
  created_at: string;
  updated_at: string;
  disaster?: Disaster;
  volunteer?: Volunteer;
  assigner?: Profile;
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  disaster_id: string | null;
  severity: DisasterSeverity;
  latitude: number | null;
  longitude: number | null;
  radius_km: number;
  created_by: string | null;
  created_at: string;
  disaster?: Disaster;
}

export interface DisasterWithDetails extends Disaster {
  reporter?: Profile;
  resources?: Resource[];
  tasks?: Task[];
}

export interface DashboardStats {
  totalDisasters: number;
  activeDisasters: number;
  totalVolunteers: number;
  availableVolunteers: number;
  totalResources: number;
  criticalDisasters: number;
}
