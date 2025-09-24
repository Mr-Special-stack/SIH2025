import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MapPin, Filter, Eye, AlertTriangle, Clock, CheckCircle } from 'lucide-react';

interface Issue {
  id: string;
  title: string;
  category: string;
  urgency: 'low' | 'medium' | 'high';
  status: 'reported' | 'in_progress' | 'resolved';
  location: { lat: number; lng: number; address: string };
  reportedAt: string;
  reportedBy: string;
}

interface IssueMapProps {
  isAdmin?: boolean;
}

export function IssueMap({ isAdmin = false }: IssueMapProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);

  // Mock data for demonstration
  const issues: Issue[] = [
    {
      id: 'CR-1001',
      title: 'Large pothole on Main Street',
      category: 'Road & Traffic',
      urgency: 'high',
      status: 'reported',
      location: { lat: 40.7128, lng: -74.0060, address: 'Main Street, Downtown' },
      reportedAt: '2 hours ago',
      reportedBy: 'John D.'
    },
    {
      id: 'CR-1002',
      title: 'Broken streetlight',
      category: 'Street Lighting',
      urgency: 'medium',
      status: 'in_progress',
      location: { lat: 40.7589, lng: -73.9851, address: 'Park Avenue, Midtown' },
      reportedAt: '5 hours ago',
      reportedBy: 'Sarah M.'
    },
    {
      id: 'CR-1003',
      title: 'Overflowing trash bin',
      category: 'Waste Management',
      urgency: 'low',
      status: 'resolved',
      location: { lat: 40.7831, lng: -73.9712, address: 'Central Park West' },
      reportedAt: '1 day ago',
      reportedBy: 'Mike R.'
    },
    {
      id: 'CR-1004',
      title: 'Blocked storm drain',
      category: 'Water & Drainage',
      urgency: 'high',
      status: 'reported',
      location: { lat: 40.7505, lng: -73.9934, address: 'Broadway, Theater District' },
      reportedAt: '30 minutes ago',
      reportedBy: 'Lisa K.'
    },
    {
      id: 'CR-1005',
      title: 'Graffiti on public building',
      category: 'Public Safety',
      urgency: 'low',
      status: 'in_progress',
      location: { lat: 40.7282, lng: -74.0776, address: 'City Hall Area' },
      reportedAt: '3 hours ago',
      reportedBy: 'David L.'
    }
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'reported': return <AlertTriangle className="w-4 h-4" />;
      case 'in_progress': return <Clock className="w-4 h-4" />;
      case 'resolved': return <CheckCircle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reported': return 'bg-orange-100 text-orange-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredIssues = issues.filter(issue => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'urgent') return issue.urgency === 'high';
    if (selectedFilter === 'recent') return issue.reportedAt.includes('hour') || issue.reportedAt.includes('minutes');
    return issue.status === selectedFilter;
  });

  return (
    <div className="p-4 pb-20 md:pb-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold">Issue Map</h1>
            <p className="text-muted-foreground">View all reported issues across the city</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedFilter} onValueChange={setSelectedFilter}>
              <SelectTrigger className="w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Issues</SelectItem>
                <SelectItem value="urgent">Urgent Only</SelectItem>
                <SelectItem value="recent">Recent Reports</SelectItem>
                <SelectItem value="reported">Reported</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Area */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-0">
                <div className="h-96 md:h-[500px] bg-muted rounded-lg relative overflow-hidden">
                  {/* Simulated Map Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
                    <div className="absolute inset-0 opacity-20">
                      <svg width="100%" height="100%" className="text-muted-foreground">
                        <defs>
                          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                      </svg>
                    </div>
                  </div>

                  {/* Issue Markers */}
                  {filteredIssues.map((issue, index) => (
                    <div
                      key={issue.id}
                      className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${
                        selectedIssue?.id === issue.id ? 'scale-125 z-20' : 'z-10'
                      }`}
                      style={{
                        left: `${20 + (index * 15) % 60}%`,
                        top: `${30 + (index * 12) % 40}%`
                      }}
                      onClick={() => setSelectedIssue(issue)}
                    >
                      <div className={`w-6 h-6 rounded-full border-2 border-white shadow-lg ${getUrgencyColor(issue.urgency)} 
                        ${selectedIssue?.id === issue.id ? 'ring-2 ring-primary' : ''}`}>
                      </div>
                      {selectedIssue?.id === issue.id && (
                        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-64 bg-white rounded-lg shadow-lg border p-3 z-30">
                          <div className="text-sm font-medium mb-1">{issue.title}</div>
                          <div className="text-xs text-muted-foreground mb-2">{issue.location.address}</div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className={getStatusColor(issue.status)}>
                              {getStatusIcon(issue.status)}
                              <span className="ml-1 capitalize">{issue.status.replace('_', ' ')}</span>
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {issue.category}
                            </Badge>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Map Controls */}
                  <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-2">
                    <div className="text-xs font-medium mb-2">Legend</div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        High Priority
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        Medium Priority
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        Low Priority
                      </div>
                    </div>
                  </div>

                  {/* Summary Stats */}
                  <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3">
                    <div className="text-xs font-medium mb-2">Active Issues</div>
                    <div className="text-2xl font-bold text-center">{filteredIssues.filter(i => i.status !== 'resolved').length}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Issues List */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Issues ({filteredIssues.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedIssue?.id === issue.id ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setSelectedIssue(issue)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="text-sm font-medium truncate pr-2">{issue.title}</div>
                      <div className={`w-3 h-3 rounded-full ${getUrgencyColor(issue.urgency)} flex-shrink-0`}></div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground truncate">{issue.location.address}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className={`text-xs ${getStatusColor(issue.status)}`}>
                        {getStatusIcon(issue.status)}
                        <span className="ml-1 capitalize">{issue.status.replace('_', ' ')}</span>
                      </Badge>
                      <span className="text-xs text-muted-foreground">{issue.reportedAt}</span>
                    </div>

                    {isAdmin && (
                      <div className="mt-2 pt-2 border-t">
                        <div className="text-xs text-muted-foreground">
                          Reporter: {issue.reportedBy} • ID: {issue.id}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}