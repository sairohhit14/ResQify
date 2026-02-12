import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { createDisaster } from '@/db/api';
import { supabase } from '@/db/supabase';
import MapComponent from '@/components/MapComponent';
import { AlertTriangle, Upload, MapPin } from 'lucide-react';
import type { DisasterSeverity } from '@/types';

export default function DisasterReportPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState<DisasterSeverity>('medium');
  const [latitude, setLatitude] = useState(37.7749);
  const [longitude, setLongitude] = useState(-122.4194);
  const [locationName, setLocationName] = useState('');
  const [affectedPopulation, setAffectedPopulation] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleMapClick = (lat: number, lng: number) => {
    setLatitude(lat);
    setLongitude(lng);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate file size (1MB)
      if (file.size > 1048576) {
        toast({
          title: 'File too large',
          description: 'Image must be less than 1MB',
          variant: 'destructive',
        });
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: 'Invalid file type',
          description: 'Please upload an image file',
          variant: 'destructive',
        });
        return;
      }

      setImageFile(file);
    }
  };

  const uploadImage = async (file: File): Promise<string | null> => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `disasters/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('app-9i8wztt5u5fl_disaster_images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('app-9i8wztt5u5fl_disaster_images')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error('Image upload error:', error);
      return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast({
        title: 'Authentication required',
        description: 'Please sign in to report a disaster',
        variant: 'destructive',
      });
      navigate('/login');
      return;
    }

    setSubmitting(true);

    try {
      let imageUrl: string | null = null;

      // Upload image if provided
      if (imageFile) {
        setUploading(true);
        imageUrl = await uploadImage(imageFile);
        setUploading(false);

        if (!imageUrl) {
          toast({
            title: 'Image upload failed',
            description: 'Continuing without image',
            variant: 'destructive',
          });
        }
      }

      // Create disaster report
      await createDisaster({
        title,
        description,
        severity,
        latitude,
        longitude,
        location_name: locationName || undefined,
        image_url: imageUrl || undefined,
        reported_by: user.id,
        affected_population: affectedPopulation ? parseInt(affectedPopulation) : 0,
      });

      toast({
        title: 'Disaster reported',
        description: 'Your report has been submitted for verification',
      });

      navigate('/map');
    } catch (error) {
      console.error('Error submitting disaster report:', error);
      toast({
        title: 'Submission failed',
        description: 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-primary" />
            <CardTitle className="text-2xl">Report Disaster</CardTitle>
          </div>
          <CardDescription>
            Provide detailed information about the disaster situation. Your report will be verified by authorities.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Disaster Title *</Label>
              <Input
                id="title"
                placeholder="e.g., Earthquake in Downtown Area"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Provide detailed information about the situation..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                required
              />
            </div>

            {/* Severity */}
            <div className="space-y-2">
              <Label htmlFor="severity">Severity Level *</Label>
              <Select value={severity} onValueChange={(value) => setSeverity(value as DisasterSeverity)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - Minor incident</SelectItem>
                  <SelectItem value="medium">Medium - Moderate impact</SelectItem>
                  <SelectItem value="high">High - Significant damage</SelectItem>
                  <SelectItem value="critical">Critical - Life-threatening</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Location Name */}
            <div className="space-y-2">
              <Label htmlFor="location">Location Name</Label>
              <Input
                id="location"
                placeholder="e.g., Downtown San Francisco"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
              />
            </div>

            {/* Map Selection */}
            <div className="space-y-2">
              <Label>
                <MapPin className="inline h-4 w-4 mr-1" />
                Select Location on Map *
              </Label>
              <p className="text-sm text-muted-foreground mb-2">
                Click on the map to set the disaster location
              </p>
              <MapComponent
                center={[latitude, longitude]}
                zoom={12}
                markers={[
                  {
                    id: 'selected',
                    position: [latitude, longitude],
                    title: 'Selected Location',
                    severity: severity,
                  },
                ]}
                onMapClick={handleMapClick}
                height="400px"
              />
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div>
                  <Label htmlFor="latitude" className="text-xs">Latitude</Label>
                  <Input
                    id="latitude"
                    type="number"
                    step="any"
                    value={latitude}
                    onChange={(e) => setLatitude(parseFloat(e.target.value))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="longitude" className="text-xs">Longitude</Label>
                  <Input
                    id="longitude"
                    type="number"
                    step="any"
                    value={longitude}
                    onChange={(e) => setLongitude(parseFloat(e.target.value))}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Affected Population */}
            <div className="space-y-2">
              <Label htmlFor="population">Estimated Affected Population</Label>
              <Input
                id="population"
                type="number"
                placeholder="e.g., 500"
                value={affectedPopulation}
                onChange={(e) => setAffectedPopulation(e.target.value)}
              />
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
              <Label htmlFor="image">Upload Image (Max 1MB)</Label>
              <div className="flex items-center gap-4">
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="flex-1"
                />
                {imageFile && (
                  <span className="text-sm text-muted-foreground">
                    {imageFile.name}
                  </span>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="submit"
                className="flex-1"
                disabled={submitting || uploading}
              >
                {uploading ? (
                  <>
                    <Upload className="mr-2 h-4 w-4 animate-spin" />
                    Uploading Image...
                  </>
                ) : submitting ? (
                  'Submitting...'
                ) : (
                  <>
                    <AlertTriangle className="mr-2 h-4 w-4" />
                    Submit Report
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/map')}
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
