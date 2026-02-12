import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getAllProfiles, updateProfile } from '@/db/api';
import { Shield, Users } from 'lucide-react';
import type { Profile, UserRole } from '@/types';

export default function AdminPage() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is authority
    if (profile && profile.role !== 'authority' && profile.role !== 'ngo') {
      navigate('/');
      return;
    }

    loadProfiles();
  }, [profile, navigate]);

  const loadProfiles = async () => {
    try {
      const data = await getAllProfiles();
      setProfiles(data);
    } catch (error) {
      console.error('Error loading profiles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId: string, newRole: UserRole) => {
    try {
      await updateProfile(userId, { role: newRole });
      toast({
        title: 'Role updated',
        description: 'User role has been updated successfully',
      });
      loadProfiles();
    } catch (error) {
      console.error('Error updating role:', error);
      toast({
        title: 'Error',
        description: 'Failed to update user role',
        variant: 'destructive',
      });
    }
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'authority':
        return 'bg-destructive text-destructive-foreground';
      case 'ngo':
        return 'bg-primary text-primary-foreground';
      case 'volunteer':
        return 'bg-secondary text-secondary-foreground';
      case 'civilian':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  if (!profile || (profile.role !== 'authority' && profile.role !== 'ngo')) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Admin Panel</h1>
        </div>
        <p className="text-muted-foreground">
          Manage user roles and permissions
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            User Management
          </CardTitle>
          <CardDescription>
            View and update user roles for the platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <Skeleton className="h-6 w-48 bg-muted" />
                  <Skeleton className="h-10 w-32 bg-muted" />
                </div>
              ))}
            </div>
          ) : profiles.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No users found
            </p>
          ) : (
            <div className="space-y-3">
              {profiles.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold">{user.username}</h3>
                      <Badge className={getRoleColor(user.role)}>
                        {user.role}
                      </Badge>
                    </div>
                    {user.full_name && (
                      <p className="text-sm text-muted-foreground">
                        {user.full_name}
                      </p>
                    )}
                    {user.email && (
                      <p className="text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Select
                      value={user.role}
                      onValueChange={(value) => handleRoleChange(user.id, value as UserRole)}
                      disabled={user.id === profile.id}
                    >
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="civilian">Civilian</SelectItem>
                        <SelectItem value="volunteer">Volunteer</SelectItem>
                        <SelectItem value="ngo">NGO</SelectItem>
                        <SelectItem value="authority">Authority</SelectItem>
                      </SelectContent>
                    </Select>
                    {user.id === profile.id && (
                      <Badge variant="outline" className="text-xs">
                        You
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Role Descriptions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Badge className={getRoleColor('authority')}>Authority</Badge>
              <p className="text-sm text-muted-foreground">
                Full access to all features including disaster verification, resource management, task assignment, and user management
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Badge className={getRoleColor('ngo')}>NGO</Badge>
              <p className="text-sm text-muted-foreground">
                Can manage resources, create tasks, and coordinate relief efforts
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Badge className={getRoleColor('volunteer')}>Volunteer</Badge>
              <p className="text-sm text-muted-foreground">
                Can view and update assigned tasks, report disasters
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Badge className={getRoleColor('civilian')}>Civilian</Badge>
              <p className="text-sm text-muted-foreground">
                Can report disasters and view public information
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
