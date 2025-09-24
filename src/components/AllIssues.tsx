import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  User, 
  Eye, 
  MessageSquare,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowUpDown
} from 'lucide-react';

interface Issue {
  id: string;
  title: string;
  category: string;
  urgency: 'low' | 'medium' | 'high';
  status: 'reported' | 'acknowledged' | 'in_progress' | 'resolved';
  location: string;
  reportedBy: string;
  reportedAt: string;
  assignedTo?: string;
  department: string;
  lastUpdate: string;
}

export function AllIssues() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterUrgency, setFilterUrgency] = useState('all');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [sortBy, setSortBy] = useState('reportedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);

  
  const allIssues: Issue[] = [
    {
      id: 'CR-1024',
      title: 'Water main break on paschim vihar extension',
      category: 'Water & Drainage',
      urgency: 'high',
      status: 'reported',
      location: '81 block B pashcim vihar',
      reportedBy: 'Rishav toppo',
      reportedAt: '2024-01-20T09:15:00Z',
      department: 'Water Department',
      lastUpdate: '2024-01-20T09:15:00Z'
    },
    {
      id: 'CR-1023',
      title: 'Traffic light malfunction at rohtak',
      category: 'Road & Traffic',
      urgency: 'high',
      status: 'in_progress',
      location: 'Main St & 5th Ave',
      reportedBy: 'Ayush Gupta',
      reportedAt: '2024-01-20T08:43:00Z',
      assignedTo: 'XYZZ',
      department: 'Public Works',
      lastUpdate: '2024-01-20T10:30:00Z'
    },
    {
      id: 'CR-1022',
      title: 'Graffiti on metro entrance',
      category: 'Public Safety',
      urgency: 'low',
      status: 'acknowledged',
      location: 'Akshardham',
      reportedBy: 'Sanskriti Jha',
      reportedAt: '2024-01-20T07:22:00Z',
      department: 'Public Safety',
      lastUpdate: '2024-01-20T08:15:00Z'
    },
    {
      id: 'CR-1021',
      title: 'Broken park bench in Central Park',
      category: 'Parks & Recreation',
      urgency: 'low',
      status: 'resolved',
      location: 'Central Park, Zone 3',
      reportedBy: 'Japjyot',
      reportedAt: '2024-01-19T14:30:00Z',
      assignedTo: 'jdnvs',
      department: 'Parks & Recreation',
      lastUpdate: '2024-01-20T09:45:00Z'
    },
    {
      id: 'CR-1020',
      title: 'Streetlight out on Park in qp block',
      category: 'Street Lighting',
      urgency: 'medium',
      status: 'in_progress',
      location: 'Park Avenue, Midtown',
      reportedBy: 'Pranav latka',
      reportedAt: '2024-01-19T16:45:00Z',
      assignedTo: 'hidfbai',
      department: 'Electrical Department',
      lastUpdate: '2024-01-20T08:00:00Z'
    },
    {
      id: 'CR-1019',
      title: 'Overflowing trash bins near school',
      category: 'Waste Management',
      urgency: 'medium',
      status: 'acknowledged',
      location: 'Roosevelt Elementary School',
      reportedBy: 'pratyush goswami',
      reportedAt: '2024-01-19T11:20:00Z',
      department: 'Sanitation',
      lastUpdate: '2024-01-19T15:30:00Z'
    }
  ];

  const departments = ['Public Works', 'Water Department', 'Electrical Department', 'Sanitation', 'Parks & Recreation', 'Public Safety'];

  const filteredIssues = allIssues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || issue.status === filterStatus;
    const matchesUrgency = filterUrgency === 'all' || issue.urgency === filterUrgency;
    const matchesDepartment = filterDepartment === 'all' || issue.department === filterDepartment;

    return matchesSearch && matchesStatus && matchesUrgency && matchesDepartment;
  });

  const sortedIssues = [...filteredIssues].sort((a, b) => {
    let aValue = a[sortBy as keyof Issue];
    let bValue = b[sortBy as keyof Issue];

    if (sortBy === 'reportedAt' || sortBy === 'lastUpdate') {
      aValue = new Date(aValue as string).getTime();
      bValue = new Date(bValue as string).getTime();
    }

    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'reported': return <AlertTriangle className="w-4 h-4" />;
      case 'acknowledged': return <Eye className="w-4 h-4" />;
      case 'in_progress': return <Clock className="w-4 h-4" />;
      case 'resolved': return <CheckCircle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  return (
    <div className="p-4 pb-20 md:pb-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">All Issues</h1>
          <p className="text-muted-foreground">Manage and track all reported civic issues</p>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search issues..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="reported">Reported</SelectItem>
                  <SelectItem value="acknowledged">Acknowledged</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterUrgency} onValueChange={setFilterUrgency}>
                <SelectTrigger>
                  <SelectValue placeholder="Urgency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Urgency</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                <SelectTrigger>
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>{sortedIssues.length} of {allIssues.length} issues</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Issues Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="cursor-pointer" onClick={() => handleSort('id')}>
                      <div className="flex items-center gap-2">
                        ID
                        <ArrowUpDown className="w-4 h-4" />
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort('title')}>
                      <div className="flex items-center gap-2">
                        Issue
                        <ArrowUpDown className="w-4 h-4" />
                      </div>
                    </TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Urgency</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort('reportedAt')}>
                      <div className="flex items-center gap-2">
                        Reported
                        <ArrowUpDown className="w-4 h-4" />
                      </div>
                    </TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedIssues.map((issue) => (
                    <TableRow key={issue.id} className="hover:bg-muted/50">
                      <TableCell>
                        <Badge variant="outline">{issue.id}</Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{issue.title}</div>
                          <div className="text-sm text-muted-foreground">{issue.category}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(issue.status)}>
                          {getStatusIcon(issue.status)}
                          <span className="ml-1 capitalize">{issue.status.replace('_', ' ')}</span>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getUrgencyColor(issue.urgency)}>
                          {issue.urgency}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="text-sm">{issue.department}</div>
                          {issue.assignedTo && (
                            <div className="text-xs text-muted-foreground">
                              Assigned to: {issue.assignedTo}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <MapPin className="w-3 h-3 text-muted-foreground" />
                          <span className="truncate max-w-32">{issue.location}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="text-sm">{formatDate(issue.reportedAt)}</div>
                          <div className="text-xs text-muted-foreground">
                            by {issue.reportedBy}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageSquare className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {sortedIssues.length === 0 && (
          <div className="text-center py-12">
            <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No issues found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or filters to see more results.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}