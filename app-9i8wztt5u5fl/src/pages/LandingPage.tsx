import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, MapPin, Package, Users, BarChart3, Bell, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 md:py-32">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="secondary" className="mb-4">
              Emergency Response Platform
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Smart Disaster Relief Coordination
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connecting government authorities, NGOs, volunteers, and affected civilians to enable faster communication, optimized resource distribution, and AI-based prioritization during disaster response operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg">
                <Link to="/report">
                  <AlertTriangle className="mr-2 h-5 w-5" />
                  Report Emergency
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg">
                <Link to="/map">
                  <MapPin className="mr-2 h-5 w-5" />
                  View Live Map
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Platform Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools for effective disaster response and coordination
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <MapPin className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Real-Time Mapping</CardTitle>
                <CardDescription>
                  Interactive map showing all active disaster zones with live updates and location-based alerts
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Package className="h-10 w-10 text-secondary mb-2" />
                <CardTitle>Resource Management</CardTitle>
                <CardDescription>
                  Track food, water, medicine, shelter, and equipment inventory to prevent duplication and shortages
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-10 w-10 text-chart-3 mb-2" />
                <CardTitle>Volunteer Coordination</CardTitle>
                <CardDescription>
                  Register volunteers with skills, assign tasks, and track progress from assigned to completed
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-chart-4 mb-2" />
                <CardTitle>AI Priority Engine</CardTitle>
                <CardDescription>
                  Automatically prioritize disaster zones based on severity, population, and resource availability
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Bell className="h-10 w-10 text-destructive mb-2" />
                <CardTitle>Instant Alerts</CardTitle>
                <CardDescription>
                  Send emergency notifications to nearby users with safety guidelines and evacuation instructions
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <AlertTriangle className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Disaster Reporting</CardTitle>
                <CardDescription>
                  Report disasters with location, images, and severity levels for immediate authority verification
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-2">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl mb-4">Our Mission</CardTitle>
                <CardDescription className="text-lg">
                  Every second counts during a disaster. Our platform bridges the gap between those who need help and those who can provide it, ensuring faster response times, better resource allocation, and ultimately, saving more lives.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button asChild size="lg" className="text-lg">
                  <Link to="/dashboard">
                    View Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join our platform today and be part of the solution. Whether you're a volunteer, NGO, or authority, your contribution matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg">
              <Link to="/volunteer/register">
                <Users className="mr-2 h-5 w-5" />
                Become a Volunteer
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/resources">
                <Package className="mr-2 h-5 w-5" />
                View Resources
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
