import { supabase } from './supabase';
import type {
  Profile,
  Disaster,
  Resource,
  Volunteer,
  Task,
  Alert,
  DisasterSeverity,
  DisasterStatus,
  TaskStatus,
  ResourceType,
  VolunteerSkill,
  DashboardStats,
} from '@/types';

// ============ Profiles ============
export const getProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  
  if (error) throw error;
  return data as Profile | null;
};

export const updateProfile = async (userId: string, updates: Partial<Profile>) => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data as Profile;
};

export const getAllProfiles = async () => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// ============ Disasters ============
export const getDisasters = async (status?: DisasterStatus) => {
  let query = supabase
    .from('disasters')
    .select(`
      *,
      reporter:profiles!reported_by(id, username, full_name, role)
    `)
    .order('created_at', { ascending: false });
  
  if (status) {
    query = query.eq('status', status);
  }
  
  const { data, error } = await query;
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getDisasterById = async (id: string) => {
  const { data, error } = await supabase
    .from('disasters')
    .select(`
      *,
      reporter:profiles!reported_by(id, username, full_name, role)
    `)
    .eq('id', id)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const createDisaster = async (disaster: {
  title: string;
  description: string;
  severity: DisasterSeverity;
  latitude: number;
  longitude: number;
  location_name?: string;
  image_url?: string;
  reported_by: string;
  affected_population?: number;
}) => {
  const { data, error } = await supabase
    .from('disasters')
    .insert(disaster)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data as Disaster;
};

export const updateDisaster = async (id: string, updates: Partial<Disaster>) => {
  const { data, error } = await supabase
    .from('disasters')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data as Disaster;
};

export const deleteDisaster = async (id: string) => {
  const { error } = await supabase
    .from('disasters')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

// ============ Resources ============
export const getResources = async (disasterId?: string) => {
  let query = supabase
    .from('resources')
    .select(`
      *,
      disaster:disasters!disaster_id(id, title, status),
      manager:profiles!managed_by(id, username, full_name)
    `)
    .order('created_at', { ascending: false });
  
  if (disasterId) {
    query = query.eq('disaster_id', disasterId);
  }
  
  const { data, error } = await query;
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createResource = async (resource: {
  name: string;
  type: ResourceType;
  quantity: number;
  unit: string;
  location_name?: string;
  latitude?: number;
  longitude?: number;
  disaster_id?: string;
  managed_by?: string;
}) => {
  const { data, error } = await supabase
    .from('resources')
    .insert(resource)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data as Resource;
};

export const updateResource = async (id: string, updates: Partial<Resource>) => {
  const { data, error } = await supabase
    .from('resources')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data as Resource;
};

export const deleteResource = async (id: string) => {
  const { error } = await supabase
    .from('resources')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

// ============ Volunteers ============
export const getVolunteers = async () => {
  const { data, error } = await supabase
    .from('volunteers')
    .select(`
      *,
      profile:profiles!profile_id(id, username, full_name, email, phone)
    `)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getVolunteerByProfileId = async (profileId: string) => {
  const { data, error } = await supabase
    .from('volunteers')
    .select(`
      *,
      profile:profiles!profile_id(id, username, full_name, email, phone)
    `)
    .eq('profile_id', profileId)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const createVolunteer = async (volunteer: {
  profile_id: string;
  skills: VolunteerSkill[];
  availability?: boolean;
  location_name?: string;
  latitude?: number;
  longitude?: number;
  experience_years?: number;
}) => {
  const { data, error } = await supabase
    .from('volunteers')
    .insert(volunteer)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data as Volunteer;
};

export const updateVolunteer = async (id: string, updates: Partial<Volunteer>) => {
  const { data, error } = await supabase
    .from('volunteers')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data as Volunteer;
};

// ============ Tasks ============
export const getTasks = async (disasterId?: string, volunteerId?: string) => {
  let query = supabase
    .from('tasks')
    .select(`
      *,
      disaster:disasters!disaster_id(id, title, severity, status),
      volunteer:volunteers!assigned_to(id, profile_id, skills),
      assigner:profiles!assigned_by(id, username, full_name)
    `)
    .order('priority', { ascending: false })
    .order('created_at', { ascending: false });
  
  if (disasterId) {
    query = query.eq('disaster_id', disasterId);
  }
  
  if (volunteerId) {
    query = query.eq('assigned_to', volunteerId);
  }
  
  const { data, error } = await query;
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createTask = async (task: {
  title: string;
  description: string;
  disaster_id: string;
  assigned_to?: string;
  assigned_by?: string;
  priority?: number;
  deadline?: string;
}) => {
  const { data, error } = await supabase
    .from('tasks')
    .insert(task)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data as Task;
};

export const updateTask = async (id: string, updates: Partial<Task>) => {
  const { data, error } = await supabase
    .from('tasks')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data as Task;
};

export const deleteTask = async (id: string) => {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

// ============ Alerts ============
export const getAlerts = async (limit = 50) => {
  const { data, error } = await supabase
    .from('alerts')
    .select(`
      *,
      disaster:disasters!disaster_id(id, title, severity, status)
    `)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createAlert = async (alert: {
  title: string;
  message: string;
  disaster_id?: string;
  severity: DisasterSeverity;
  latitude?: number;
  longitude?: number;
  radius_km?: number;
  created_by?: string;
}) => {
  const { data, error } = await supabase
    .from('alerts')
    .insert(alert)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data as Alert;
};

// ============ Dashboard Stats ============
export const getDashboardStats = async (): Promise<DashboardStats> => {
  const [disasters, volunteers, resources] = await Promise.all([
    supabase.from('disasters').select('id, status, severity'),
    supabase.from('volunteers').select('id, availability'),
    supabase.from('resources').select('id'),
  ]);

  const allDisasters = Array.isArray(disasters.data) ? disasters.data : [];
  const allVolunteers = Array.isArray(volunteers.data) ? volunteers.data : [];
  const allResources = Array.isArray(resources.data) ? resources.data : [];

  return {
    totalDisasters: allDisasters.length,
    activeDisasters: allDisasters.filter(d => d.status === 'active' || d.status === 'verified').length,
    totalVolunteers: allVolunteers.length,
    availableVolunteers: allVolunteers.filter(v => v.availability).length,
    totalResources: allResources.length,
    criticalDisasters: allDisasters.filter(d => d.severity === 'critical').length,
  };
};

// ============ Realtime Subscriptions ============
export const subscribeToDisasters = (callback: (payload: any) => void) => {
  return supabase
    .channel('disasters-changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'disasters',
      },
      callback
    )
    .subscribe();
};

export const subscribeToResources = (callback: (payload: any) => void) => {
  return supabase
    .channel('resources-changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'resources',
      },
      callback
    )
    .subscribe();
};

export const subscribeToTasks = (callback: (payload: any) => void) => {
  return supabase
    .channel('tasks-changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'tasks',
      },
      callback
    )
    .subscribe();
};
