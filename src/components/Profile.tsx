import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Bell, 
  Shield, 
  Edit,
  Camera,
  Award,
  LogOut
} from 'lucide-react';
import { toast } from 'sonner';
// import { type User as SupabaseUser } from '../lib/supabase-local'; // Commented out for demo mode
import { type User as SupabaseUser } from '../lib/demo-auth'; // Demo mode

interface ProfileProps {
  onLogout: () => void;
  isAdmin?: boolean;
  currentUser: SupabaseUser | null; // Correctly define the prop
}

export function Profile({ onLogout, isAdmin = false, currentUser }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [locationTracking, setLocationTracking] = useState(true);

  // Initialize state with real user data passed from the parent component
  const [editableUserData, setEditableUserData] = useState({
    name: `${currentUser?.first_name || ''} ${currentUser?.last_name || ''}`.trim() || 'N/A',
    email: currentUser?.email || 'N/A',
    phone: currentUser?.phone || 'N/A',
    joinDate: currentUser?.created_at ? new Date(currentUser.created_at).toLocaleDateString() : 'N/A',
    // Mock data for other fields
    address: '123 Main Street, City, State 12345',
    totalReports: isAdmin ? 0 : 12,
    resolvedIssues: isAdmin ? 156 : 8,
    points: isAdmin ? 0 : 240
  });

  const handleSave = () => {
    // Here you would implement the logic to save the updated data to your database
    setIsEditing(false);
    toast.success('Profile updated successfully');
  };

  const handleLogout = () => {
    onLogout();
    toast.success('Logged out successfully');
  };
  
  // Display a fallback if user data isn't available
  if (!currentUser) {
    return (
      <div className="p-4 flex justify-center items-center h-screen">
        <p>Loading user data or user not found...</p>
      </div>
    );
  }

  // Helper function to get initials for the avatar fallback
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <div className="p-4 pb-20 md:pb-4 max-w-4xl mx-auto">
      <div className="space-y-6">
        {/* Profile Header */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src="/placeholder-avatar.jpg" alt={`${editableUserData.name}'s avatar`} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {getInitials(editableUserData.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {editableUserData.name}
                    {isAdmin && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        Admin
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>
                    Member since {editableUserData.joinDate}
                  </CardDescription>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                <Edit className="w-4 h-4 mr-2" />
                {isEditing ? 'Cancel' : 'Edit'}
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Statistics Cards */}
        {!isAdmin && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Reports</p>
                    <p className="text-2xl font-bold">{editableUserData.totalReports}</p>
                  </div>
                  <Camera className="w-8 h-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Resolved Issues</p>
                    <p className="text-2xl font-bold">{editableUserData.resolvedIssues}</p>
                  </div>
                  <Award className="w-8 h-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Civic Points</p>
                    <p className="text-2xl font-bold">{editableUserData.points}</p>
                  </div>
                  <User className="w-8 h-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>
              {isEditing ? 'Update your personal details' : 'Your profile information'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                {isEditing ? (
                  <Input
                    id="name"
                    value={editableUserData.name}
                    onChange={(e) => setEditableUserData({ ...editableUserData, name: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span>{editableUserData.name}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                {isEditing ? (
                  <Input
                    id="email"
                    type="email"
                    value={editableUserData.email}
                    onChange={(e) => setEditableUserData({ ...editableUserData, email: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>{editableUserData.email}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                {isEditing ? (
                  <Input
                    id="phone"
                    value={editableUserData.phone}
                    onChange={(e) => setEditableUserData({ ...editableUserData, phone: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>{editableUserData.phone}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                {isEditing ? (
                  <Input
                    id="address"
                    value={editableUserData.address}
                    onChange={(e) => setEditableUserData({ ...editableUserData, address: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{editableUserData.address}</span>
                  </div>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  Save Changes
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>
              Manage your app preferences and notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Push Notifications
                </Label>
                <p className="text-sm text-muted-foreground">
                  Receive updates about your reports and civic issues
                </p>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Location Tracking
                </Label>
                <p className="text-sm text-muted-foreground">
                  Allow automatic location detection for reports
                </p>
              </div>
              <Switch
                checked={locationTracking}
                onCheckedChange={setLocationTracking}
              />
            </div>
          </CardContent>
        </Card>

        {/* Logout Section */}
        <Card>
          <CardContent className="pt-6">
            <Button
              variant="destructive"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}