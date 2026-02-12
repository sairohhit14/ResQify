import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { getTasks, getVolunteerByProfileId, updateTask, subscribeToTasks } from '@/db/api';
import { CheckCircle2, Clock, PlayCircle, AlertCircle, Users } from 'lucide-react';
import type { Task, TaskStatus } from '@/types';

export default function VolunteerTaskPage() {
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [volunteerId, setVolunteerId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      loadVolunteerAndTasks();
    }

    const channel = subscribeToTasks(() => {
      if (volunteerId) {
        loadTasks(volunteerId);
      }
    });

    return () => {
      channel.unsubscribe();
    };
  }, [user, volunteerId]);

  const loadVolunteerAndTasks = async () => {
    if (!user) return;

    try {
      const volunteer = await getVolunteerByProfileId(user.id);
      if (volunteer) {
        setVolunteerId(volunteer.id);
        await loadTasks(volunteer.id);
      } else {
        setLoading(false);
      }
    } catch (error) {
      console.error('Error loading volunteer data:', error);
      setLoading(false);
    }
  };

  const loadTasks = async (volId: string) => {
    try {
      const data = await getTasks(undefined, volId);
      setTasks(data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (taskId: string, newStatus: TaskStatus) => {
    try {
      await updateTask(taskId, { status: newStatus });
      toast({
        title: 'Task updated',
        description: `Task status changed to ${newStatus}`,
      });
      if (volunteerId) {
        loadTasks(volunteerId);
      }
    } catch (error) {
      console.error('Error updating task:', error);
      toast({
        title: 'Error',
        description: 'Failed to update task status',
        variant: 'destructive',
      });
    }
  };

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'assigned':
        return 'bg-secondary text-secondary-foreground';
      case 'in_progress':
        return 'bg-warning text-warning-foreground';
      case 'completed':
        return 'bg-success text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'assigned':
        return <Clock className="h-4 w-4" />;
      case 'in_progress':
        return <PlayCircle className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle2 className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  const tasksByStatus = {
    assigned: tasks.filter((t) => t.status === 'assigned'),
    in_progress: tasks.filter((t) => t.status === 'in_progress'),
    completed: tasks.filter((t) => t.status === 'completed'),
  };

  const completionRate = tasks.length > 0
    ? Math.round((tasksByStatus.completed.length / tasks.length) * 100)
    : 0;

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Please sign in to view tasks</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-12 w-64 mb-6 bg-muted" />
        <div className="grid md:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4 bg-muted" />
                <Skeleton className="h-4 w-1/2 bg-muted" />
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!volunteerId) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <AlertCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-2">Not Registered as Volunteer</h2>
            <p className="text-muted-foreground mb-6">
              You need to register as a volunteer to view and manage tasks
            </p>
            <div className="flex gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/volunteer/register">
                  <Users className="mr-2 h-5 w-5" />
                  Register as Volunteer
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/">
                  Go Home
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">My Tasks</h1>
        <p className="text-muted-foreground">
          View and manage your assigned relief tasks
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Tasks</CardDescription>
            <CardTitle className="text-3xl">{tasks.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Assigned</CardDescription>
            <CardTitle className="text-3xl text-secondary">
              {tasksByStatus.assigned.length}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>In Progress</CardDescription>
            <CardTitle className="text-3xl text-warning">
              {tasksByStatus.in_progress.length}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Completed</CardDescription>
            <CardTitle className="text-3xl text-success">
              {tasksByStatus.completed.length}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Completion Progress */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Completion Rate</CardTitle>
          <CardDescription>Your overall task completion progress</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Progress value={completionRate} className="h-3" />
            <p className="text-sm text-muted-foreground text-right">
              {completionRate}% Complete
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Tasks by Status */}
      {tasks.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <AlertCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No tasks assigned yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {/* Assigned Tasks */}
          {tasksByStatus.assigned.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-secondary" />
                Assigned Tasks
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasksByStatus.assigned.map((task) => (
                  <Card key={task.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <Badge className={getStatusColor(task.status)}>
                          {getStatusIcon(task.status)}
                          <span className="ml-1">{task.status}</span>
                        </Badge>
                        {task.disaster && (
                          <Badge variant="outline" className="text-xs">
                            {task.disaster.severity}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg">{task.title}</CardTitle>
                      <CardDescription>{task.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button
                        onClick={() => handleUpdateStatus(task.id, 'in_progress')}
                        className="w-full"
                      >
                        <PlayCircle className="mr-2 h-4 w-4" />
                        Start Task
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* In Progress Tasks */}
          {tasksByStatus.in_progress.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <PlayCircle className="h-5 w-5 text-warning" />
                In Progress
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasksByStatus.in_progress.map((task) => (
                  <Card key={task.id} className="border-warning">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <Badge className={getStatusColor(task.status)}>
                          {getStatusIcon(task.status)}
                          <span className="ml-1">{task.status}</span>
                        </Badge>
                        {task.disaster && (
                          <Badge variant="outline" className="text-xs">
                            {task.disaster.severity}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg">{task.title}</CardTitle>
                      <CardDescription>{task.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button
                        onClick={() => handleUpdateStatus(task.id, 'completed')}
                        className="w-full"
                        variant="default"
                      >
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Mark Complete
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Completed Tasks */}
          {tasksByStatus.completed.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-success" />
                Completed Tasks
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasksByStatus.completed.map((task) => (
                  <Card key={task.id} className="opacity-75">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <Badge className={getStatusColor(task.status)}>
                          {getStatusIcon(task.status)}
                          <span className="ml-1">{task.status}</span>
                        </Badge>
                        {task.disaster && (
                          <Badge variant="outline" className="text-xs">
                            {task.disaster.severity}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg">{task.title}</CardTitle>
                      <CardDescription>{task.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
