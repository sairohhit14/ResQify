import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { getDashboardStats, getDisasters, getResources, getVolunteers } from '@/db/api';
import { BarChart3, AlertTriangle, Package, Users, TrendingUp, Activity, Briefcase } from 'lucide-react';
import type { DashboardStats } from '@/types';

export default function AuthorityDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [recentDisasters, setRecentDisasters] = useState<any[]>([]);
  const [resourceSummary, setResourceSummary] = useState<any[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsData, disasters, resources] = await Promise.all([
        getDashboardStats(),
        getDisasters(),
        getResources(),
      ]);

      setStats(statsData);
      setRecentDisasters(disasters.slice(0, 5));

      // Summarize resources by type
      const summary = resources.reduce(
        (acc, resource) => {
          const existing = acc.find((item) => item.type === resource.type);
          if (existing) {
            existing.count += 1;
            existing.totalQuantity += resource.quantity;
          } else {
            acc.push({
              type: resource.type,
              count: 1,
              totalQuantity: resource.quantity,
            });
          }
          return acc;
        },
        [] as any[]
      );
      setResourceSummary(summary);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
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

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-12 w-64 mb-6 bg-muted" />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4 bg-muted" />
                <Skeleton className="h-8 w-1/2 bg-muted" />
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Authority Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time overview of disaster relief operations
          </p>
        </div>
        <Button asChild size="lg">
          <Link to="/manage-tasks">
            <Briefcase className="mr-2 h-5 w-5" />
            Manage Tasks
          </Link>
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Disasters</CardTitle>
            <AlertTriangle className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.totalDisasters || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stats?.activeDisasters || 0} active
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-destructive/10 to-destructive/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Critical Zones</CardTitle>
            <Activity className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">
              {stats?.criticalDisasters || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Require immediate attention
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Volunteers</CardTitle>
            <Users className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.totalVolunteers || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stats?.availableVolunteers || 0} available
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-chart-3/10 to-chart-3/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Resources</CardTitle>
            <Package className="h-5 w-5 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.totalResources || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Items in inventory
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-chart-4/10 to-chart-4/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
            <TrendingUp className="h-5 w-5 text-chart-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {stats?.activeDisasters && stats?.totalVolunteers
                ? Math.round((stats.totalVolunteers / stats.activeDisasters) * 10) / 10
                : 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Volunteers per disaster
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-chart-5/10 to-chart-5/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Analytics</CardTitle>
            <BarChart3 className="h-5 w-5 text-chart-5" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">Live</div>
            <p className="text-xs text-muted-foreground mt-1">
              Real-time monitoring
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Disasters */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Disasters</CardTitle>
            <CardDescription>Latest reported disaster zones</CardDescription>
          </CardHeader>
          <CardContent>
            {recentDisasters.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No disasters reported
              </p>
            ) : (
              <div className="space-y-4">
                {recentDisasters.map((disaster) => (
                  <div
                    key={disaster.id}
                    className="flex items-start justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-1">{disaster.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">
                        {disaster.location_name || 'Location not specified'}
                      </p>
                      <div className="flex gap-2">
                        <Badge className={getSeverityColor(disaster.severity)} variant="secondary">
                          {disaster.severity}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {disaster.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(disaster.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Resource Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Resource Inventory</CardTitle>
            <CardDescription>Summary by resource type</CardDescription>
          </CardHeader>
          <CardContent>
            {resourceSummary.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No resources in inventory
              </p>
            ) : (
              <div className="space-y-4">
                {resourceSummary.map((item) => (
                  <div
                    key={item.type}
                    className="flex items-center justify-between p-3 rounded-lg border border-border"
                  >
                    <div>
                      <h4 className="font-semibold capitalize">{item.type}</h4>
                      <p className="text-sm text-muted-foreground">
                        {item.count} different items
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {item.totalQuantity}
                      </div>
                      <p className="text-xs text-muted-foreground">Total units</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
