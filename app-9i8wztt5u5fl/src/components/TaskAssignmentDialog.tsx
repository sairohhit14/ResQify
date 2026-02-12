import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getVolunteers, getDisasters, createTask } from '@/db/api';
import { Users, MapPin, Briefcase, AlertCircle } from 'lucide-react';
import type { Volunteer, Disaster } from '@/types';

interface TaskAssignmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTaskCreated?: () => void;
  assignedBy?: string;
  preSelectedDisasterId?: string;
}

export default function TaskAssignmentDialog({
  open,
  onOpenChange,
  onTaskCreated,
  assignedBy,
  preSelectedDisasterId,
}: TaskAssignmentDialogProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Data
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [disasters, setDisasters] = useState<Disaster[]>([]);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [disasterId, setDisasterId] = useState(preSelectedDisasterId || '');
  const [volunteerId, setVolunteerId] = useState('');
  const [priority, setPriority] = useState('5');
  const [deadline, setDeadline] = useState('');

  useEffect(() => {
    if (open) {
      loadData();
    }
  }, [open]);

  useEffect(() => {
    if (preSelectedDisasterId) {
      setDisasterId(preSelectedDisasterId);
    }
  }, [preSelectedDisasterId]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [volunteersData, disastersData] = await Promise.all([
        getVolunteers(),
        getDisasters(),
      ]);
      setVolunteers(volunteersData);
      setDisasters(disastersData.filter((d) => d.status === 'active' || d.status === 'verified'));
    } catch (error) {
      console.error('Error loading data:', error);
      toast({
        title: 'Error loading data',
        description: 'Failed to load volunteers and disasters',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !disasterId || !volunteerId) {
      toast({
        title: 'Missing information',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);

    try {
      await createTask({
        title: title.trim(),
        description: description.trim(),
        disaster_id: disasterId,
        assigned_to: volunteerId,
        assigned_by: assignedBy,
        priority: parseInt(priority),
        deadline: deadline || undefined,
      });

      toast({
        title: 'Task assigned successfully',
        description: 'The volunteer has been notified',
      });

      // Reset form
      setTitle('');
      setDescription('');
      setDisasterId(preSelectedDisasterId || '');
      setVolunteerId('');
      setPriority('5');
      setDeadline('');

      onOpenChange(false);
      onTaskCreated?.();
    } catch (error: any) {
      console.error('Error creating task:', error);
      toast({
        title: 'Failed to assign task',
        description: error.message || 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const availableVolunteers = volunteers.filter((v) => v.availability);
  const selectedVolunteer = volunteers.find((v) => v.id === volunteerId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Assign Task to Volunteer
          </DialogTitle>
          <DialogDescription>
            Create and assign a task to an available volunteer
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Task Title */}
          <div className="space-y-2">
            <Label htmlFor="title">
              Task Title *
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Distribute medical supplies"
              required
            />
          </div>

          {/* Task Description */}
          <div className="space-y-2">
            <Label htmlFor="description">
              Description *
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide detailed instructions for the volunteer..."
              rows={4}
              required
            />
          </div>

          {/* Disaster Selection */}
          <div className="space-y-2">
            <Label htmlFor="disaster">
              Related Disaster *
            </Label>
            {loading ? (
              <Skeleton className="h-10 w-full" />
            ) : (
              <Select value={disasterId} onValueChange={setDisasterId} required>
                <SelectTrigger id="disaster">
                  <SelectValue placeholder="Select disaster" />
                </SelectTrigger>
                <SelectContent>
                  {disasters.length === 0 ? (
                    <div className="p-4 text-center text-sm text-muted-foreground">
                      No active disasters found
                    </div>
                  ) : (
                    disasters.map((disaster) => (
                      <SelectItem key={disaster.id} value={disaster.id}>
                        <div className="flex items-center gap-2">
                          <Badge variant={disaster.severity === 'critical' ? 'destructive' : 'secondary'}>
                            {disaster.severity}
                          </Badge>
                          <span>{disaster.title}</span>
                        </div>
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Volunteer Selection */}
          <div className="space-y-2">
            <Label htmlFor="volunteer">
              Assign to Volunteer *
            </Label>
            {loading ? (
              <Skeleton className="h-10 w-full" />
            ) : (
              <>
                <Select value={volunteerId} onValueChange={setVolunteerId} required>
                  <SelectTrigger id="volunteer">
                    <SelectValue placeholder="Select volunteer" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableVolunteers.length === 0 ? (
                      <div className="p-4 text-center text-sm text-muted-foreground">
                        <AlertCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        No available volunteers
                      </div>
                    ) : (
                      availableVolunteers.map((volunteer) => (
                        <SelectItem key={volunteer.id} value={volunteer.id}>
                          <div className="flex flex-col gap-1 py-1">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              <span className="font-medium">
                                {volunteer.profile?.full_name || volunteer.profile?.username || 'Unknown'}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              <span>{volunteer.location_name || 'Location not specified'}</span>
                            </div>
                            <div className="flex gap-1 flex-wrap mt-1">
                              {volunteer.skills.map((skill) => (
                                <Badge key={skill} variant="outline" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>

                {/* Selected Volunteer Info */}
                {selectedVolunteer && (
                  <div className="p-3 bg-muted rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Selected Volunteer</span>
                      <Badge variant="secondary">
                        {selectedVolunteer.experience_years || 0} years exp
                      </Badge>
                    </div>
                    <div className="flex gap-1 flex-wrap">
                      {selectedVolunteer.skills.map((skill) => (
                        <Badge key={skill} variant="default" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <Label htmlFor="priority">
              Priority (1-10)
            </Label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger id="priority">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((p) => (
                  <SelectItem key={p} value={p.toString()}>
                    <div className="flex items-center gap-2">
                      <span>Priority {p}</span>
                      {p >= 8 && <Badge variant="destructive">High</Badge>}
                      {p >= 5 && p < 8 && <Badge variant="secondary">Medium</Badge>}
                      {p < 5 && <Badge variant="outline">Low</Badge>}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Deadline */}
          <div className="space-y-2">
            <Label htmlFor="deadline">
              Deadline (Optional)
            </Label>
            <Input
              id="deadline"
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting || loading}>
              {submitting ? 'Assigning...' : 'Assign Task'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
