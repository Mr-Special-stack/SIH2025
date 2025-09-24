import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  MapPin,
  Filter,
  Calendar,
  ArrowRight,
  Eye
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

interface AdminDashboardProps {
  onViewChange: (view: string) => void;
}

export function AdminDashboard({ onViewChange }: AdminDashboardProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  // Mock analytics data
  const reportTrends = [
    { name: 'Mon', reports: 12, resolved: 8 },
    { name: 'Tue', reports: 19, resolved: 15 },
    { name: 'Wed', reports: 15, resolved: 12 },
    { name: 'Thu', reports: 22, resolved: 18 },
    { name: 'Fri', reports: 28, resolved: 20 },
    { name: 'Sat', reports: 16, resolved: 14 },
    { name: 'Sun', reports: 8, resolved: 6 }
  ];

  const categoryData = [
    { name: 'Road & Traffic', value: 35, color: '#8884d8' },
    { name: 'Street Lighting', value: 20, color: '#82ca9d' },
    { name: 'Waste Management', value: 18, color: '#ffc658' },
    { name: 'Water & Drainage', value: 15, color: '#ff7300' },
    { name: 'Public Safety', value: 8, color: '#00ff00' },
    { name: 'Other', value: 4, color: '#0088fe' }
  ];

  const departmentPerformance = [
    { name: 'Public Works', avgTime: 2.3, resolved: 89 },
    { name: 'Electrical', avgTime: 1.8, resolved: 94 },
    { name: 'Sanitation', avgTime: 3.1, resolved: 76 },
    { name: 'Water Dept.', avgTime: 4.2, resolved: 82 },
    { name: 'Parks & Rec', avgTime: 2.9, resolved: 88 }
  ];

  const recentIssues = [
    {
      id: 'CR-1024',
      title: 'Water main break on Oak Street',
      urgency: 'high',
      status: 'reported',
      department: 'Water Dept.',
      reportedAt: '15 minutes ago',
      location: 'Oak Street, Financial District'
    },
    {
      id: 'CR-1023',
      title: 'Traffic light malfunction',
      urgency: 'high',
      status: 'in_progress',
      department: 'Public Works',
      reportedAt: '32 minutes ago',
      location: 'Main St & 5th Ave'
    },
    {
      id: 'CR-1022',
      title: 'Graffiti on subway entrance',
      urgency: 'low',
      status: 'reported',
      department: 'Public Safety',
      reportedAt: '1 hour ago',
      location: 'Union Square Station'
    },
    {
      id: 'CR-1021',
      title: 'Broken park bench',
      urgency: 'low',
      status: 'acknowledged',
      department: 'Parks & Rec',
      reportedAt: '2 hours ago',
      location: 'Central Park, Zone 3'
    }
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reported': return 'bg-orange-100 text-orange-800';
      case 'acknowledged': return 'bg-blue-100 text-blue-800';
      case 'in_progress': return 'bg-purple-100 text-purple-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-4 pb-20 md:pb-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Municipal Issue Management System</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger className="w-32">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Reports</p>
                  <p className="text-2xl font-bold">1,247</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +12% from last week
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Issues</p>
                  <p className="text-2xl font-bold">89</p>
                  <p className="text-xs text-red-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +5 since yesterday
                  </p>
                </div>
                <Clock className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Resolved</p>
                  <p className="text-2xl font-bold">892</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    72% resolution rate
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg Response</p>
                  <p className="text-2xl font-bold">2.3d</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    -0.5d improvement
                  </p>
                </div>
                <Users className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Report Trends Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Report Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={reportTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="reports" fill="#8884d8" name="New Reports" />
                  <Bar dataKey="resolved" fill="#82ca9d" name="Resolved" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Issues by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-4">
                {categoryData.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: item.color }} />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Department Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Department Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentPerformance.map((dept, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{dept.name}</span>
                      <div className="text-right">
                        <div className="text-sm font-medium">{dept.resolved}% resolved</div>
                        <div className="text-xs text-muted-foreground">{dept.avgTime}d avg</div>
                      </div>
                    </div>
                    <Progress value={dept.resolved} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent High Priority Issues */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Recent Issues</CardTitle>
                <Button variant="outline" size="sm" onClick={() => onViewChange('all-issues')}>
                  View All
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentIssues.map((issue) => (
                  <div key={issue.id} className="flex items-start gap-3 p-3 rounded-lg border">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs">#{issue.id}</Badge>
                        <Badge className={`text-xs ${getUrgencyColor(issue.urgency)}`}>
                          {issue.urgency}
                        </Badge>
                      </div>
                      <h4 className="font-medium text-sm truncate">{issue.title}</h4>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{issue.location}</span>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <Badge className={`text-xs ${getStatusColor(issue.status)}`}>
                          {issue.status.replace('_', ' ')}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{issue.reportedAt}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col" onClick={() => onViewChange('all-issues')}>
                <AlertTriangle className="w-6 h-6 mb-2" />
                View All Issues
              </Button>
              <Button variant="outline" className="h-20 flex-col" onClick={() => onViewChange('map')}>
                <MapPin className="w-6 h-6 mb-2" />
                Issue Map
              </Button>
              <Button variant="outline" className="h-20 flex-col" onClick={() => onViewChange('analytics')}>
                <BarChart className="w-6 h-6 mb-2" />
                Analytics
              </Button>
              <Button variant="outline" className="h-20 flex-col" onClick={() => onViewChange('settings')}>
                <Users className="w-6 h-6 mb-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}