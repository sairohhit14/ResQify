import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getTasks, getVolunteers, subscribeToTasks } from '@/db/api';
import { Plus, Users, CheckCircle2, Clock, PlayCircle, AlertCircle } from 'lucide-react';
import TaskAssignmentDialog from '@/components/TaskAssignmentDialog';
import type { Task, Volunteer } from '@/types';

export default function TaskManagementPage() {
  const { user, profile } = useAuth();
  const { toast } = useToast();

  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [showAssignDialog, setShowAssignDialog] = useState(false);

  useEffect(() => {
    loadData();
    
    // Subscribe to real-time task updates
    const channel = subscribeToTasks((payload) => {
      if (payload.eventType === 'INSERT') {
        setTasks((prev) => [payload.new as Task, ...prev]);
      } else if (payload.eventType === 'UPDATE') {
        setTasks((prev) =>
          prev.map((task) => (task.id === payload.new.id ? payload.new as Task : task))
        );
      } else if (payload.eventType === 'DELETE') {
        setTasks((prev) => prev.filter((task) => task.id !== payload.old.id));
      }
    });

    return () => {
      channel.unsubscribe();
    };
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [tasksData, volunteersData] = await Promise.all([
        getTasks(),
        getVolunteers(),
      ]);
      setTasks(tasksData);
      setVolunteers(volunteersData);
    } catch (error) {
      console.error('Error loading data:', error);
      toast({
        title: 'Error loading data',
        description: 'Failed to load tasks and volunteers',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-4 w-4" />;
      case 'in_progress':
        return <PlayCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'default';
      case 'in_progress':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const tasksByStatus = {
    assigned: tasks.filter((t) => t.status === 'assigned'),
    in_progress: tasks.filter((t) => t.status === 'in_progress'),
    completed: tasks.filter((t) => t.status === 'completed'),
  };

  const availableVolunteers = volunteers.filter((v) => v.availability);

  if (!user || (profile?.role !== 'authority' && profile?.role !== 'ngo')) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <AlertCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
            <p className="text-muted-foreground">
              Only authorities and NGOs can manage tasks
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Task Management</h1>
          <p className="text-muted-foreground">
            Assign and monitor volunteer tasks
          </p>
        </div>
        <Button onClick={() => setShowAssignDialog(true)} size="lg">
          <Plus className="mr-2 h-5 w-5" />
          Assign New Task
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{tasks.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Assigned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">
              {tasksByStatus.assigned.length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              In Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {tasksByStatus.in_progress.length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {tasksByStatus.completed.length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Available Volunteers */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Available Volunteers
          </CardTitle>
          <CardDescription>
            {availableVolunteers.length} volunteers ready for assignment
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : availableVolunteers.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No volunteers currently available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableVolunteers.map((volunteer) => (
                <Card key={volunteer.id}>
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      <div className="font-semibold">
                        {volunteer.profile?.full_name || volunteer.profile?.username || 'Unknown'}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {volunteer.location_name || 'Location not specified'}
                      </div>
                      <div className="flex gap-1 flex-wrap">
                        {volunteer.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {volunteer.experience_years || 0} years experience
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tasks List */}
      <Card>
        <CardHeader>
          <CardTitle>All Tasks</CardTitle>
          <CardDescription>
            Monitor and track all assigned tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <AlertCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">No tasks assigned yet</p>
              <p className="text-sm">Click "Assign New Task" to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => (
                <Card key={task.id}>
                  <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start gap-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{task.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              {task.description}
                            </p>
                          </div>
                          <Badge variant={getStatusColor(task.status)} className="flex items-center gap-1">
                            {getStatusIcon(task.status)}
                            {task.status.replace('_', ' ')}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          {task.disaster && (
                            <div className="flex items-center gap-1">
                              <AlertCircle className="h-4 w-4" />
                              <span>{task.disaster.title}</span>
                            </div>
                          )}
                          {task.volunteer?.profile && (
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              <span>
                                {task.volunteer.profile.full_name || task.volunteer.profile.username}
                              </span>
                            </div>
                          )}
                          {task.priority && (
                            <Badge variant={task.priority >= 8 ? 'destructive' : 'outline'}>
                              Priority {task.priority}
                            </Badge>
                          )}
                        </div>

                        {task.deadline && (
                          <div className="text-xs text-muted-foreground">
                            Deadline: {new Date(task.deadline).toLocaleString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Task Assignment Dialog */}
      <TaskAssignmentDialog
        open={showAssignDialog}
        onOpenChange={setShowAssignDialog}
        onTaskCreated={loadData}
        assignedBy={user?.id}
      />
    </div>
  );
}
