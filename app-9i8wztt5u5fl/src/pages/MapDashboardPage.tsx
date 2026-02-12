import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import MapComponent from '@/components/MapComponent';
import { getDisasters, subscribeToDisasters } from '@/db/api';
import { MapPin, AlertTriangle, Users, Calendar } from 'lucide-react';
import type { Disaster, DisasterStatus } from '@/types';

export default function MapDashboardPage() {
  const [disasters, setDisasters] = useState<Disaster[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<DisasterStatus | 'all'>('all');
  const [selectedDisaster, setSelectedDisaster] = useState<Disaster | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadDisasters();

    // Subscribe to real-time updates
    const channel = subscribeToDisasters((payload) => {
      console.log('Disaster update:', payload);
      loadDisasters();
    });

    return () => {
      channel.unsubscribe();
    };
  }, [statusFilter]);

  const loadDisasters = async () => {
    try {
      const filter = statusFilter === 'all' ? undefined : statusFilter;
      const data = await getDisasters(filter);
      setDisasters(data);
    } catch (error) {
      console.error('Error loading disasters:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-destructive text-destructive-foreground';
      case 'high':
        return 'bg-primary text-primary-foreground';
      case 'medium':
        return 'bg-warning text-warning-foreground';
      case 'low':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-destructive text-destructive-foreground';
      case 'verified':
        return 'bg-primary text-primary-foreground';
      case 'reported':
        return 'bg-warning text-warning-foreground';
      case 'resolved':
        return 'bg-success text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const mapMarkers = disasters.map((disaster) => ({
    id: disaster.id,
    position: [disaster.latitude, disaster.longitude] as [number, number],
    title: disaster.title,
    severity: disaster.severity,
    onClick: () => setSelectedDisaster(disaster),
  }));

  const mapCenter: [number, number] = disasters.length > 0
    ? [disasters[0].latitude, disasters[0].longitude]
    : [37.7749, -122.4194];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Live Disaster Map</h1>
        <p className="text-muted-foreground">
          Real-time visualization of all reported disaster zones
        </p>
      </div>

      {/* Filter */}
      <div className="mb-6 flex gap-4 items-center">
        <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as DisasterStatus | 'all')}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Disasters</SelectItem>
            <SelectItem value="reported">Reported</SelectItem>
            <SelectItem value="verified">Verified</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={() => navigate('/report')}>
          <AlertTriangle className="mr-2 h-4 w-4" />
          Report New Disaster
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Interactive Map
              </CardTitle>
              <CardDescription>
                Click on markers to view disaster details
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="w-full h-[600px] bg-muted" />
              ) : (
                <MapComponent
                  center={mapCenter}
                  zoom={10}
                  markers={mapMarkers}
                  height="600px"
                />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Disaster List / Details */}
        <div className="space-y-4">
          {selectedDisaster ? (
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl">{selectedDisaster.title}</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedDisaster(null)}
                  >
                    ✕
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Badge className={getSeverityColor(selectedDisaster.severity)}>
                    {selectedDisaster.severity}
                  </Badge>
                  <Badge className={getStatusColor(selectedDisaster.status)}>
                    {selectedDisaster.status}
                  </Badge>
                </div>

                {selectedDisaster.image_url && (
                  <img
                    src={selectedDisaster.image_url}
                    alt={selectedDisaster.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                )}

                <div>
                  <h4 className="font-semibold mb-1">Description</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedDisaster.description}
                  </p>
                </div>

                {selectedDisaster.location_name && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedDisaster.location_name}</span>
                  </div>
                )}

                {selectedDisaster.affected_population > 0 && (
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedDisaster.affected_population} people affected</span>
                  </div>
                )}

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(selectedDisaster.created_at).toLocaleString()}</span>
                </div>

                {selectedDisaster.reporter && (
                  <div className="text-sm">
                    <span className="text-muted-foreground">Reported by: </span>
                    <span className="font-medium">{selectedDisaster.reporter.username}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <>
              <h3 className="font-semibold text-lg">Recent Disasters</h3>
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <Skeleton className="h-6 w-3/4 bg-muted" />
                      <Skeleton className="h-4 w-1/2 bg-muted" />
                    </CardHeader>
                  </Card>
                ))
              ) : disasters.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center text-muted-foreground">
                    No disasters reported
                  </CardContent>
                </Card>
              ) : (
                disasters.slice(0, 5).map((disaster) => (
                  <Card
                    key={disaster.id}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setSelectedDisaster(disaster)}
                  >
                    <CardHeader>
                      <CardTitle className="text-base">{disaster.title}</CardTitle>
                      <div className="flex gap-2 mt-2">
                        <Badge className={getSeverityColor(disaster.severity)}>
                          {disaster.severity}
                        </Badge>
                        <Badge className={getStatusColor(disaster.status)}>
                          {disaster.status}
                        </Badge>
                      </div>
                      {disaster.location_name && (
                        <p className="text-sm text-muted-foreground mt-2">
                          {disaster.location_name}
                        </p>
                      )}
                    </CardHeader>
                  </Card>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
