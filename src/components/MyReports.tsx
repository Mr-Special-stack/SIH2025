import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { AlertTriangle, Clock, CheckCircle, MessageSquare, Calendar, MapPin, Eye } from 'lucide-react';
// import { dbHelpers, authHelpers, realtimeHelpers, type Issue } from '../lib/supabase'; // Commented out for demo mode
import { demoDbHelpers as dbHelpers, authHelpers, demoRealtimeHelpers as realtimeHelpers } from '../lib/demo-data-helpers';
import { getCurrentDemoUser } from '../lib/demo-auth';
import { type Issue } from '../lib/sample-data';
import { toast } from 'sonner';

interface Report extends Issue {
  reportedAt: string;
  lastUpdate: string;
  progress: number;
  updates: Array<{
    date: string;
    status: string;
    message: string;
    department?: string;
  }>;
  estimatedResolution?: string;
}

export function MyReports() {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReports();
    
    // Set up real-time subscription
    const subscription = realtimeHelpers.subscribeToIssues((payload) => {
      console.log('Real-time update:', payload);
      loadReports(); // Reload reports when there's an update
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const loadReports = async () => {
    try {
      // Check if user is logged in using demo auth
      const user = getCurrentDemoUser();
      if (!user) {
        toast.error('You must be logged in to view reports');
        return;
      }

      const { data, error } = await dbHelpers.getIssues(user.id, false);
      if (error) {
        toast.error('Failed to load reports');
        console.error('Error loading reports:', error);
        return;
      }

      // Transform issues to reports format
      const transformedReports: Report[] = (data || []).map((issue: any) => ({
        ...issue,
        reportedAt: formatDate(issue.created_at),
        lastUpdate: formatDate(issue.updated_at),
        progress: getProgressPercentage(issue.status),
        updates: [
          {
            date: formatDate(issue.created_at),
            status: 'reported',
            message: 'Report submitted and received'
          }
        ],
        estimatedResolution: getEstimatedResolution(issue.priority, issue.category)
      }));

      setReports(transformedReports);
    } catch (error) {
      console.error('Error loading reports:', error);
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) {
      const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
      return diffInHours === 0 ? 'Just now' : `${diffInHours} hours ago`;
    } else if (diffInDays === 1) {
      return '1 day ago';
    } else if (diffInDays < 7) {
      return `${diffInDays} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const getProgressPercentage = (status: string): number => {
    switch (status) {
      case 'reported': return 25;
      case 'in_progress': return 60;
      case 'resolved': return 100;
      case 'closed': return 100;
      default: return 0;
    }
  };

  const getEstimatedResolution = (priority: string, category: string): string => {
    const urgentCategories = ['Public Safety', 'Water & Drainage'];
    
    if (priority === 'high' || urgentCategories.includes(category)) {
      return '1-2 days';
    } else if (priority === 'medium') {
      return '3-5 days';
    } else {
      return '5-10 days';
    }
  };

  if (selectedReport) {
    return (
      <div className="p-4 pb-20 md:pb-4">
        <div className="max-w-4xl mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => setSelectedReport(null)}
            className="mb-4"
          >
            ← Back to My Reports
          </Button>
          
          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {selectedReport.title}
                    <Badge variant="outline">#{selectedReport.id}</Badge>
                  </CardTitle>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Reported {selectedReport.reportedAt}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {selectedReport.location}
                    </div>
                  </div>
                </div>
                <Badge className={getStatusColor(selectedReport.status)}>
                  {getStatusIcon(selectedReport.status)}
                  <span className="ml-1 capitalize">{selectedReport.status.replace('_', ' ')}</span>
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Progress Section */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Progress</span>
                  <span className="text-sm text-muted-foreground">{selectedReport.progress}%</span>
                </div>
                <Progress value={selectedReport.progress} className="h-2" />
                {selectedReport.estimatedResolution && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Estimated resolution: {selectedReport.estimatedResolution}
                  </p>
                )}
              </div>

              {/* Timeline */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Timeline</h3>
                <div className="space-y-4">
                  {selectedReport.updates.map((update, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(update.status)}`}>
                          {getStatusIcon(update.status)}
                        </div>
                        {index < selectedReport.updates.length - 1 && (
                          <div className="w-px h-8 bg-border mt-2"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-1">
                          <span className="font-medium capitalize">
                            {update.status.replace('_', ' ')}
                          </span>
                          <span className="text-sm text-muted-foreground">{update.date}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{update.message}</p>
                        {update.department && (
                          <Badge variant="outline" className="mt-2">
                            {update.department}
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 pb-20 md:pb-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">My Reports</h1>
          <p className="text-muted-foreground">Track the progress of your submitted issues</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{reports.length}</div>
              <div className="text-sm text-muted-foreground">Total Reports</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">
                {reports.filter(r => r.status === 'resolved').length}
              </div>
              <div className="text-sm text-muted-foreground">Resolved</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">
                {reports.filter(r => r.status === 'in_progress').length}
              </div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">
                {reports.filter(r => r.status === 'reported' || r.status === 'acknowledged').length}
              </div>
              <div className="text-sm text-muted-foreground">Pending</div>
            </CardContent>
          </Card>
        </div>

        {/* Reports List */}
        <div className="space-y-4">
          {reports.map((report) => (
            <Card 
              key={report.id} 
              className={`cursor-pointer hover:shadow-md transition-shadow border-l-4 ${getUrgencyColor(report.urgency)}`}
              onClick={() => setSelectedReport(report)}
            >
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold">{report.title}</h3>
                      <Badge variant="outline">#{report.id}</Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {report.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {report.reportedAt}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline">{report.category}</Badge>
                      <Badge className={getStatusColor(report.status)}>
                        {getStatusIcon(report.status)}
                        <span className="ml-1 capitalize">{report.status.replace('_', ' ')}</span>
                      </Badge>
                    </div>

                    {report.status !== 'resolved' && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{report.progress}%</span>
                        </div>
                        <Progress value={report.progress} className="h-2" />
                      </div>
                    )}
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-muted-foreground mb-2">
                      Last update: {report.lastUpdate}
                    </div>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {reports.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No reports yet</h3>
              <p className="text-muted-foreground">
                You haven't submitted any issue reports. Start by reporting a civic issue in your area.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'reported': return <AlertTriangle className="w-4 h-4" />;
    case 'acknowledged': return <Eye className="w-4 h-4" />;
    case 'in_progress': return <Clock className="w-4 h-4" />;
    case 'resolved': return <CheckCircle className="w-4 h-4" />;
    default: return <AlertTriangle className="w-4 h-4" />;
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case 'reported': return 'bg-orange-100 text-orange-800';
    case 'acknowledged': return 'bg-blue-100 text-blue-800';
    case 'in_progress': return 'bg-purple-100 text-purple-800';
    case 'resolved': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}

function getUrgencyColor(urgency: string) {
  switch (urgency) {
    case 'high': return 'border-l-red-500';
    case 'medium': return 'border-l-yellow-500';
    case 'low': return 'border-l-green-500';
    default: return 'border-l-gray-500';
  }
}