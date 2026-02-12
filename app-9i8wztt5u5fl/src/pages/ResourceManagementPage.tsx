import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getResources, createResource, updateResource, deleteResource, subscribeToResources } from '@/db/api';
import { Package, Plus, Edit, Trash2 } from 'lucide-react';
import type { Resource, ResourceType } from '@/types';

export default function ResourceManagementPage() {
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [type, setType] = useState<ResourceType>('food');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('');
  const [locationName, setLocationName] = useState('');

  const isAuthority = profile?.role === 'authority' || profile?.role === 'ngo';

  useEffect(() => {
    loadResources();

    const channel = subscribeToResources(() => {
      loadResources();
    });

    return () => {
      channel.unsubscribe();
    };
  }, []);

  const loadResources = async () => {
    try {
      const data = await getResources();
      setResources(data);
    } catch (error) {
      console.error('Error loading resources:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName('');
    setType('food');
    setQuantity('');
    setUnit('');
    setLocationName('');
    setEditingResource(null);
  };

  const handleOpenDialog = (resource?: Resource) => {
    if (resource) {
      setEditingResource(resource);
      setName(resource.name);
      setType(resource.type);
      setQuantity(resource.quantity.toString());
      setUnit(resource.unit);
      setLocationName(resource.location_name || '');
    } else {
      resetForm();
    }
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast({
        title: 'Authentication required',
        description: 'Please sign in',
        variant: 'destructive',
      });
      return;
    }

    try {
      const resourceData = {
        name,
        type,
        quantity: parseInt(quantity),
        unit,
        location_name: locationName || undefined,
        managed_by: user.id,
      };

      if (editingResource) {
        await updateResource(editingResource.id, resourceData);
        toast({
          title: 'Resource updated',
          description: 'Resource has been updated successfully',
        });
      } else {
        await createResource(resourceData);
        toast({
          title: 'Resource added',
          description: 'New resource has been added to inventory',
        });
      }

      setDialogOpen(false);
      resetForm();
      loadResources();
    } catch (error) {
      console.error('Error saving resource:', error);
      toast({
        title: 'Error',
        description: 'Failed to save resource',
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this resource?')) return;

    try {
      await deleteResource(id);
      toast({
        title: 'Resource deleted',
        description: 'Resource has been removed from inventory',
      });
      loadResources();
    } catch (error) {
      console.error('Error deleting resource:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete resource',
        variant: 'destructive',
      });
    }
  };

  const getTypeColor = (type: ResourceType) => {
    switch (type) {
      case 'food':
        return 'bg-chart-3 text-white';
      case 'water':
        return 'bg-secondary text-secondary-foreground';
      case 'medicine':
        return 'bg-destructive text-destructive-foreground';
      case 'shelter':
        return 'bg-warning text-warning-foreground';
      case 'equipment':
        return 'bg-chart-5 text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const groupedResources = resources.reduce(
    (acc, resource) => {
      if (!acc[resource.type]) {
        acc[resource.type] = [];
      }
      acc[resource.type].push(resource);
      return acc;
    },
    {} as Record<ResourceType, Resource[]>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Resource Management</h1>
          <p className="text-muted-foreground">
            Track and manage relief resources inventory
          </p>
        </div>
        {isAuthority && (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleOpenDialog()}>
                <Plus className="mr-2 h-4 w-4" />
                Add Resource
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingResource ? 'Edit Resource' : 'Add New Resource'}
                </DialogTitle>
                <DialogDescription>
                  Enter resource details for inventory tracking
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Resource Name *</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Bottled Water"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Type *</Label>
                  <Select value={type} onValueChange={(value) => setType(value as ResourceType)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="food">Food</SelectItem>
                      <SelectItem value="water">Water</SelectItem>
                      <SelectItem value="medicine">Medicine</SelectItem>
                      <SelectItem value="shelter">Shelter</SelectItem>
                      <SelectItem value="equipment">Equipment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity *</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="100"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit *</Label>
                    <Input
                      id="unit"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      placeholder="bottles, kg, boxes"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={locationName}
                    onChange={(e) => setLocationName(e.target.value)}
                    placeholder="Storage location"
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    {editingResource ? 'Update' : 'Add'} Resource
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4 bg-muted" />
                <Skeleton className="h-4 w-1/2 bg-muted" />
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : Object.keys(groupedResources).length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No resources in inventory</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {(Object.keys(groupedResources) as ResourceType[]).map((resourceType) => (
            <div key={resourceType}>
              <h2 className="text-xl font-semibold mb-4 capitalize flex items-center gap-2">
                <Badge className={getTypeColor(resourceType)}>{resourceType}</Badge>
                <span className="text-muted-foreground text-sm">
                  ({groupedResources[resourceType].length} items)
                </span>
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupedResources[resourceType].map((resource) => (
                  <Card key={resource.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <CardTitle className="text-lg">{resource.name}</CardTitle>
                          <CardDescription className="mt-1">
                            {resource.location_name || 'No location specified'}
                          </CardDescription>
                        </div>
                        {isAuthority && (
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleOpenDialog(resource)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(resource.id)}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-primary">
                        {resource.quantity}
                        <span className="text-lg text-muted-foreground ml-2">
                          {resource.unit}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
