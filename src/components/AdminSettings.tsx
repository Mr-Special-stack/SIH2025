import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { 
  Settings, 
  Users, 
  Building2, 
  Bell, 
  Database, 
  Shield, 
  Download, 
  Upload,
  Activity,
  LogOut,
  Save,
  RotateCcw,
  AlertCircle,
  CheckCircle,
  Trash2,
  Plus
} from 'lucide-react';
import { toast } from 'sonner';

interface AdminSettingsProps {
  onLogout: () => void;
}

export function AdminSettings({ onLogout }: AdminSettingsProps) {
  const [systemSettings, setSystemSettings] = useState({
    siteName: 'CivicReport',
    maxFileSize: '10',
    autoAssignment: true,
    emailNotifications: true,
    smsNotifications: false,
    maintenanceMode: false,
    publicReports: true,
    anonymousReports: true,
    reportApproval: false
  });

  const [departments] = useState([
    { id: 1, name: 'Road Maintenance', email: 'roads@city.gov', active: true },
    { id: 2, name: 'Waste Management', email: 'waste@city.gov', active: true },
    { id: 3, name: 'Street Lighting', email: 'lighting@city.gov', active: true },
    { id: 4, name: 'Parks & Recreation', email: 'parks@city.gov', active: false }
  ]);

  const [systemStats] = useState({
    totalUsers: 1250,
    activeIssues: 89,
    resolvedToday: 23,
    avgResponseTime: '2.4 hours',
    systemUptime: '99.8%',
    storageUsed: '2.3 GB',
    lastBackup: '2 hours ago'
  });

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully');
  };

  const handleExportData = () => {
    toast.success('Data export initiated. You will receive an email when ready.');
  };

  const handleBackup = () => {
    toast.success('Backup started. This may take a few minutes.');
  };

  const handleLogout = () => {
    toast.success('Logged out successfully');
    onLogout();
  };

  return (
    <div className="p-4 pb-20 md:pb-4 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">Administrative Settings</h1>
        <p className="text-muted-foreground">
          Manage system configuration and administrative preferences
        </p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-6">
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="departments" className="flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            Departments
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="data" className="flex items-center gap-2">
            <Database className="w-4 h-4" />
            Data
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Configuration</CardTitle>
              <CardDescription>
                Basic system settings and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="siteName">Site Name</Label>
                  <Input
                    id="siteName"
                    value={systemSettings.siteName}
                    onChange={(e) => setSystemSettings({...systemSettings, siteName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxFileSize">Max File Size (MB)</Label>
                  <Input
                    id="maxFileSize"
                    type="number"
                    value={systemSettings.maxFileSize}
                    onChange={(e) => setSystemSettings({...systemSettings, maxFileSize: e.target.value})}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-assign Reports</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically assign reports to appropriate departments
                    </p>
                  </div>
                  <Switch
                    checked={systemSettings.autoAssignment}
                    onCheckedChange={(checked) => setSystemSettings({...systemSettings, autoAssignment: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Public Report Viewing</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow public to view submitted reports
                    </p>
                  </div>
                  <Switch
                    checked={systemSettings.publicReports}
                    onCheckedChange={(checked) => setSystemSettings({...systemSettings, publicReports: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Anonymous Reports</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow users to submit reports anonymously
                    </p>
                  </div>
                  <Switch
                    checked={systemSettings.anonymousReports}
                    onCheckedChange={(checked) => setSystemSettings({...systemSettings, anonymousReports: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Require Report Approval</Label>
                    <p className="text-sm text-muted-foreground">
                      Reports must be approved before being public
                    </p>
                  </div>
                  <Switch
                    checked={systemSettings.reportApproval}
                    onCheckedChange={(checked) => setSystemSettings({...systemSettings, reportApproval: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      Maintenance Mode
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Put the system in maintenance mode
                    </p>
                  </div>
                  <Switch
                    checked={systemSettings.maintenanceMode}
                    onCheckedChange={(checked) => setSystemSettings({...systemSettings, maintenanceMode: checked})}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
                <Button onClick={handleSaveSettings}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
              <CardDescription>
                Current system health and statistics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold">{systemStats.totalUsers.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Active Issues</p>
                  <p className="text-2xl font-bold text-orange-600">{systemStats.activeIssues}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Resolved Today</p>
                  <p className="text-2xl font-bold text-green-600">{systemStats.resolvedToday}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Avg Response</p>
                  <p className="text-2xl font-bold">{systemStats.avgResponseTime}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* User Management */}
        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Manage user accounts and permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">User Registration</h4>
                    <p className="text-sm text-muted-foreground">
                      Control how new users can register
                    </p>
                  </div>
                  <Button variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Admin User
                  </Button>
                </div>

                <Alert>
                  <Activity className="h-4 w-4" />
                  <AlertTitle>User Activity</AlertTitle>
                  <AlertDescription>
                    1,250 total users • 89 active today • 12 new registrations this week
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Department Management */}
        <TabsContent value="departments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Department Management</CardTitle>
              <CardDescription>
                Manage city departments and their configurations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button className="w-full md:w-auto">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Department
                </Button>

                <div className="space-y-3">
                  {departments.map((dept) => (
                    <div key={dept.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Building2 className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{dept.name}</p>
                          <p className="text-sm text-muted-foreground">{dept.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={dept.active ? "default" : "secondary"}>
                          {dept.active ? "Active" : "Inactive"}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>
                Configure system notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Send email notifications for system events
                  </p>
                </div>
                <Switch
                  checked={systemSettings.emailNotifications}
                  onCheckedChange={(checked) => setSystemSettings({...systemSettings, emailNotifications: checked})}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>SMS Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Send SMS notifications for urgent issues
                  </p>
                </div>
                <Switch
                  checked={systemSettings.smsNotifications}
                  onCheckedChange={(checked) => setSystemSettings({...systemSettings, smsNotifications: checked})}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Management */}
        <TabsContent value="data" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Data Management</CardTitle>
              <CardDescription>
                Backup, export, and manage system data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <h4 className="font-medium">Data Export</h4>
                  <p className="text-sm text-muted-foreground">
                    Export system data for analysis or backup
                  </p>
                  <Button onClick={handleExportData} className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Export All Data
                  </Button>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">System Backup</h4>
                  <p className="text-sm text-muted-foreground">
                    Create a full system backup
                  </p>
                  <Button onClick={handleBackup} variant="outline" className="w-full">
                    <Upload className="w-4 h-4 mr-2" />
                    Create Backup
                  </Button>
                </div>
              </div>

              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Storage Status</AlertTitle>
                <AlertDescription>
                  Using {systemStats.storageUsed} of available storage • Last backup: {systemStats.lastBackup}
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>
                Manage system security and access controls
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <Shield className="h-4 w-4" />
                <AlertTitle>Security Status</AlertTitle>
                <AlertDescription>
                  System uptime: {systemStats.systemUptime} • All security checks passed • Last security scan: 1 day ago
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Logout Section */}
      <Card className="mt-6">
        <CardContent className="pt-6">
          <Button
            variant="destructive"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout from Admin Panel
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}