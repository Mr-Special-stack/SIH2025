import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Camera, 
  Map, 
  FileText, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  MapPin,
  Users,
  Award,
  Bell,
  ArrowRight,
  Target
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CitizenHomeProps {
  onViewChange: (view: string) => void;
}

export function CitizenHome({ onViewChange }: CitizenHomeProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [userStats] = useState({
    reportsSubmitted: 12,
    issuesResolved: 8,
    civicPoints: 240,
    rank: 'Bronze Contributor'
  });

  const [recentActivity] = useState([
    { id: 1, type: 'resolved', title: 'Pothole on Oak Street', date: '2 hours ago', points: 20 },
    { id: 2, type: 'submitted', title: 'Broken streetlight reported', date: '1 day ago', points: 10 },
    { id: 3, type: 'resolved', title: 'Overflowing trash bin', date: '3 days ago', points: 15 }
  ]);

  const [cityStats] = useState({
    totalIssues: 1245,
    resolvedThisWeek: 89,
    activeReports: 156,
    responseTime: '2.4 hours'
  });

  const [quickActions] = useState([
    {
      id: 'report',
      title: 'Report Issue',
      description: 'Take a photo and report a civic problem',
      icon: Camera,
      color: 'bg-blue-500',
      action: () => onViewChange('report')
    },
    {
      id: 'map',
      title: 'View Map',
      description: 'See issues in your neighborhood',
      icon: Map,
      color: 'bg-green-500',
      action: () => onViewChange('map')
    },
    {
      id: 'my-reports',
      title: 'My Reports',
      description: 'Track your submitted issues',
      icon: FileText,
      color: 'bg-purple-500',
      action: () => onViewChange('my-reports')
    }
  ]);

  const [tips] = useState([
    'Take clear, well-lit photos when reporting issues',
    'Include specific location details in your reports',
    'Check if an issue has already been reported nearby',
    'Add voice notes for additional context'
  ]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="p-4 pb-20 md:pb-4 max-w-4xl mx-auto space-y-6">
      {/* Welcome Header */}
      <div className="relative text-center py-8 mb-4 overflow-hidden rounded-lg">
        <div className="absolute inset-0">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1709339792481-dbab89e64df0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwY2l2aWMlMjBpbXByb3ZlbWVudCUyMGNvbW11bml0eXxlbnwxfHx8fDE3NTgzNjc4Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Community improvement"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 p-6">
          <h1 className="text-2xl font-bold mb-2">
            {getGreeting()}, Citizen! 👋
          </h1>
          <p className="text-muted-foreground">
            Help make your city better by reporting civic issues
          </p>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Card 
              key={action.id}
              className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              onClick={action.action}
            >
              <CardContent className="p-6 text-center">
                <div className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">{action.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{action.description}</p>
                <Button size="sm" className="w-full">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* User Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5" />
            Your Impact
          </CardTitle>
          <CardDescription>
            Your contribution to making the city better
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mx-auto mb-2">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold">{userStats.reportsSubmitted}</p>
              <p className="text-sm text-muted-foreground">Reports</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mx-auto mb-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold">{userStats.issuesResolved}</p>
              <p className="text-sm text-muted-foreground">Resolved</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-full mx-auto mb-2">
                <Target className="w-6 h-6 text-yellow-600" />
              </div>
              <p className="text-2xl font-bold">{userStats.civicPoints}</p>
              <p className="text-sm text-muted-foreground">Points</p>
            </div>
            <div className="text-center">
              <Badge variant="secondary" className="mb-2">{userStats.rank}</Badge>
              <p className="text-sm text-muted-foreground">Your Rank</p>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Progress to Silver Contributor</span>
              <span>{userStats.civicPoints}/500 points</span>
            </div>
            <Progress value={(userStats.civicPoints / 500) * 100} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Recent Activity
          </CardTitle>
          <CardDescription>
            Your latest civic engagement activities
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                {activity.type === 'resolved' ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                )}
                <div>
                  <p className="font-medium text-sm">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.date}</p>
                </div>
              </div>
              <Badge variant="outline" className="text-xs">
                +{activity.points} pts
              </Badge>
            </div>
          ))}
          
          <Button 
            variant="outline" 
            className="w-full mt-4"
            onClick={() => onViewChange('my-reports')}
          >
            View All Reports
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* City Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            City Overview
          </CardTitle>
          <CardDescription>
            How your community is making a difference
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{cityStats.totalIssues.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Total Issues</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{cityStats.resolvedThisWeek}</p>
              <p className="text-sm text-muted-foreground">Resolved This Week</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{cityStats.activeReports}</p>
              <p className="text-sm text-muted-foreground">Active Reports</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{cityStats.responseTime}</p>
              <p className="text-sm text-muted-foreground">Avg Response</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tips & Announcements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Tips & Announcements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <Bell className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-900">New Feature Available!</p>
                  <p className="text-sm text-blue-800">
                    You can now add voice notes to your reports for better context.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium">Reporting Tips:</h4>
              <ul className="space-y-1">
                {tips.map((tip, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start space-x-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}