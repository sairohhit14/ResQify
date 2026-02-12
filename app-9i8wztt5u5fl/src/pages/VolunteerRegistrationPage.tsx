import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { createVolunteer, getVolunteerByProfileId } from '@/db/api';
import { Users, Heart, CheckCircle2 } from 'lucide-react';
import type { VolunteerSkill } from '@/types';

const SKILL_OPTIONS: { value: VolunteerSkill; label: string; description: string }[] = [
  {
    value: 'medical',
    label: 'Medical',
    description: 'First aid, nursing, emergency medical care',
  },
  {
    value: 'rescue',
    label: 'Rescue',
    description: 'Search and rescue, emergency response',
  },
  {
    value: 'logistics',
    label: 'Logistics',
    description: 'Supply management, transportation, coordination',
  },
  {
    value: 'communication',
    label: 'Communication',
    description: 'Translation, public relations, information dissemination',
  },
  {
    value: 'technical',
    label: 'Technical',
    description: 'IT support, equipment operation, engineering',
  },
];

export default function VolunteerRegistrationPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);

  // Form state
  const [selectedSkills, setSelectedSkills] = useState<VolunteerSkill[]>([]);
  const [availability, setAvailability] = useState(true);
  const [locationName, setLocationName] = useState('');
  const [experienceYears, setExperienceYears] = useState('');

  useEffect(() => {
    checkExistingRegistration();
  }, [user]);

  const checkExistingRegistration = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const existingVolunteer = await getVolunteerByProfileId(user.id);
      if (existingVolunteer) {
        setAlreadyRegistered(true);
      }
    } catch (error) {
      console.error('Error checking volunteer registration:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSkillToggle = (skill: VolunteerSkill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast({
        title: 'Authentication required',
        description: 'Please sign in to register as a volunteer',
        variant: 'destructive',
      });
      navigate('/login');
      return;
    }

    if (selectedSkills.length === 0) {
      toast({
        title: 'Skills required',
        description: 'Please select at least one skill',
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);

    try {
      await createVolunteer({
        profile_id: user.id,
        skills: selectedSkills,
        availability,
        location_name: locationName || undefined,
        experience_years: experienceYears ? parseInt(experienceYears) : 0,
      });

      toast({
        title: 'Registration successful!',
        description: 'You are now registered as a volunteer. Thank you for your service!',
      });

      navigate('/tasks');
    } catch (error: any) {
      console.error('Error registering volunteer:', error);
      toast({
        title: 'Registration failed',
        description: error.message || 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardContent className="py-12 text-center">
            <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">Sign In Required</h2>
            <p className="text-muted-foreground mb-6">
              Please sign in to register as a volunteer
            </p>
            <Button onClick={() => navigate('/login')}>
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardContent className="py-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="text-muted-foreground mt-4">Loading...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (alreadyRegistered) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="border-success">
          <CardHeader className="text-center">
            <CheckCircle2 className="h-16 w-16 mx-auto mb-4 text-success" />
            <CardTitle className="text-2xl">Already Registered</CardTitle>
            <CardDescription>
              You are already registered as a volunteer
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              Thank you for your commitment to helping during disasters!
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => navigate('/tasks')}>
                View My Tasks
              </Button>
              <Button variant="outline" onClick={() => navigate('/')}>
                Go Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/10 p-4 rounded-full">
              <Heart className="h-12 w-12 text-primary" />
            </div>
          </div>
          <CardTitle className="text-3xl">Become a Volunteer</CardTitle>
          <CardDescription className="text-base">
            Join our team of dedicated volunteers helping communities during disasters.
            Your skills and time can save lives.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Skills Selection */}
            <div className="space-y-4">
              <div>
                <Label className="text-base font-semibold">
                  Select Your Skills *
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Choose all skills that apply to you
                </p>
              </div>

              <div className="space-y-3">
                {SKILL_OPTIONS.map((skill) => (
                  <div
                    key={skill.value}
                    className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-colors ${
                      selectedSkills.includes(skill.value)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Checkbox
                      checked={selectedSkills.includes(skill.value)}
                      onCheckedChange={() => handleSkillToggle(skill.value)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Label 
                          htmlFor={`skill-${skill.value}`}
                          className="font-semibold cursor-pointer"
                          onClick={() => handleSkillToggle(skill.value)}
                        >
                          {skill.label}
                        </Label>
                        {selectedSkills.includes(skill.value) && (
                          <Badge variant="default" className="text-xs">
                            Selected
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <Label htmlFor="experience">
                Years of Experience (Optional)
              </Label>
              <Input
                id="experience"
                type="number"
                min="0"
                max="50"
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                placeholder="e.g., 2"
              />
              <p className="text-xs text-muted-foreground">
                How many years of relevant experience do you have?
              </p>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">
                Your Location (Optional)
              </Label>
              <Input
                id="location"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g., San Francisco, CA"
              />
              <p className="text-xs text-muted-foreground">
                Helps us assign tasks in your area
              </p>
            </div>

            {/* Availability */}
            <div className="flex items-center justify-between p-4 rounded-lg border border-border">
              <div className="space-y-1">
                <Label htmlFor="availability" className="font-semibold">
                  Currently Available
                </Label>
                <p className="text-sm text-muted-foreground">
                  Can you respond to emergency tasks right now?
                </p>
              </div>
              <Switch
                id="availability"
                checked={availability}
                onCheckedChange={setAvailability}
              />
            </div>

            {/* Info Box */}
            <div className="bg-muted/50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-sm">What to Expect:</h4>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Receive task assignments based on your skills</li>
                <li>Track your progress and completion rate</li>
                <li>Update your availability anytime</li>
                <li>Make a real difference in disaster response</li>
              </ul>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="submit"
                className="flex-1"
                disabled={submitting || selectedSkills.length === 0}
              >
                {submitting ? (
                  'Registering...'
                ) : (
                  <>
                    <Heart className="mr-2 h-4 w-4" />
                    Register as Volunteer
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
