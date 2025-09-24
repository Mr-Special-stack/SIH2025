import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Download,
  Target,
  Clock,
  Users,
  BarChart3
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { Button } from './ui/button';

export function Analytics() {
  const [timeRange, setTimeRange] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('reports');

  // Mock analytics data
  const reportTrends = [
    { date: 'Jan 1', reports: 45, resolved: 38, avgTime: 2.1 },
    { date: 'Jan 8', reports: 52, resolved: 44, avgTime: 2.3 },
    { date: 'Jan 15', reports: 48, resolved: 41, avgTime: 2.0 },
    { date: 'Jan 22', reports: 61, resolved: 52, avgTime: 2.4 },
    { date: 'Jan 29', reports: 55, resolved: 48, avgTime: 2.2 },
    { date: 'Feb 5', reports: 68, resolved: 58, avgTime: 2.1 },
    { date: 'Feb 12', reports: 72, resolved: 65, avgTime: 1.9 },
    { date: 'Feb 19', reports: 59, resolved: 54, avgTime: 2.0 }
  ];

  const categoryBreakdown = [
    { name: 'Road & Traffic', value: 285, percentage: 35, color: '#8884d8', trend: '+12%' },
    { name: 'Street Lighting', value: 162, percentage: 20, color: '#82ca9d', trend: '+8%' },
    { name: 'Waste Management', value: 146, percentage: 18, color: '#ffc658', trend: '-3%' },
    { name: 'Water & Drainage', value: 122, percentage: 15, color: '#ff7300', trend: '+15%' },
    { name: 'Public Safety', value: 65, percentage: 8, color: '#00ff00', trend: '+5%' },
    { name: 'Parks & Recreation', value: 32, percentage: 4, color: '#0088fe', trend: '-1%' }
  ];

  const departmentMetrics = [
    { 
      name: 'Public Works', 
      totalIssues: 285, 
      resolved: 254, 
      avgResponseTime: 2.1, 
      targetTime: 2.0,
      efficiency: 89,
      trend: '+5%'
    },
    { 
      name: 'Electrical Department', 
      totalIssues: 162, 
      resolved: 152, 
      avgResponseTime: 1.8, 
      targetTime: 2.0,
      efficiency: 94,
      trend: '+8%'
    },
    { 
      name: 'Sanitation', 
      totalIssues: 146, 
      resolved: 111, 
      avgResponseTime: 3.2, 
      targetTime: 3.0,
      efficiency: 76,
      trend: '-2%'
    },
    { 
      name: 'Water Department', 
      totalIssues: 122, 
      resolved: 100, 
      avgResponseTime: 4.1, 
      targetTime: 4.0,
      efficiency: 82,
      trend: '+3%'
    },
    { 
      name: 'Parks & Recreation', 
      totalIssues: 97, 
      resolved: 85, 
      avgResponseTime: 2.9, 
      targetTime: 3.0,
      efficiency: 88,
      trend: '+7%'
    }
  ];

  const resolutionData = [
    { period: 'Week 1', target: 80, actual: 75 },
    { period: 'Week 2', target: 80, actual: 82 },
    { period: 'Week 3', target: 80, actual: 78 },
    { period: 'Week 4', target: 80, actual: 85 },
    { period: 'Week 5', target: 80, actual: 88 },
    { period: 'Week 6', target: 80, actual: 84 },
    { period: 'Week 7', target: 80, actual: 89 },
    { period: 'Week 8', target: 80, actual: 87 }
  ];

  const urgencyDistribution = [
    { name: 'High', value: 18, color: '#ef4444' },
    { name: 'Medium', value: 35, color: '#f59e0b' },
    { name: 'Low', value: 47, color: '#10b981' }
  ];

  const citizenEngagement = [
    { metric: 'Active Reporters', value: '2,847', change: '+12%', trend: 'up' },
    { metric: 'Repeat Users', value: '1,234', change: '+8%', trend: 'up' },
    { metric: 'App Downloads', value: '15,692', change: '+25%', trend: 'up' },
    { metric: 'Satisfaction Rate', value: '87%', change: '+3%', trend: 'up' }
  ];

  return (
    <div className="p-4 pb-20 md:pb-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
            <p className="text-muted-foreground">Insights into civic issue reporting and resolution</p>
          </div>
          <div className="flex gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-40">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Last Week</SelectItem>
                <SelectItem value="month">Last Month</SelectItem>
                <SelectItem value="quarter">Last Quarter</SelectItem>
                <SelectItem value="year">Last Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: 'Total Reports', value: '1,247', change: '+12%', trend: 'up', icon: BarChart3 },
            { title: 'Resolution Rate', value: '72%', change: '+3%', trend: 'up', icon: Target },
            { title: 'Avg Response Time', value: '2.3 days', change: '-0.5d', trend: 'up', icon: Clock },
            { title: 'Citizen Satisfaction', value: '87%', change: '+3%', trend: 'up', icon: Users }
          ].map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                      <p className="text-2xl font-bold">{kpi.value}</p>
                      <p className={`text-xs flex items-center mt-1 ${
                        kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {kpi.trend === 'up' ? 
                          <TrendingUp className="w-3 h-3 mr-1" /> : 
                          <TrendingDown className="w-3 h-3 mr-1" />
                        }
                        {kpi.change} from last period
                      </p>
                    </div>
                    <Icon className="w-8 h-8 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Report Trends Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Report Trends Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={reportTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="reports" 
                  stackId="1" 
                  stroke="#8884d8" 
                  fill="#8884d8" 
                  fillOpacity={0.6}
                  name="New Reports"
                />
                <Area 
                  type="monotone" 
                  dataKey="resolved" 
                  stackId="2" 
                  stroke="#82ca9d" 
                  fill="#82ca9d" 
                  fillOpacity={0.6}
                  name="Resolved"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Category Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Issues by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categoryBreakdown.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{category.name}</span>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={
                          category.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                        }>
                          {category.trend}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{category.value}</span>
                      </div>
                    </div>
                    <Progress value={category.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Urgency Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Issues by Urgency Level</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={urgencyDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {urgencyDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-3 gap-4 mt-4">
                {urgencyDistribution.map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <div className="text-xl font-bold">{item.value}%</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Department Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Department Performance Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="grid grid-cols-1 gap-4">
                {departmentMetrics.map((dept, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold">{dept.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {dept.resolved} of {dept.totalIssues} issues resolved
                        </p>
                      </div>
                      <Badge variant="outline" className={
                        dept.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                      }>
                        {dept.trend}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Efficiency</p>
                        <p className="text-xl font-bold">{dept.efficiency}%</p>
                        <Progress value={dept.efficiency} className="h-2 mt-1" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Avg Response</p>
                        <p className="text-xl font-bold">{dept.avgResponseTime}d</p>
                        <p className="text-xs text-muted-foreground">Target: {dept.targetTime}d</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Resolution Rate</p>
                        <p className="text-xl font-bold">
                          {Math.round((dept.resolved / dept.totalIssues) * 100)}%
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resolution Target Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Resolution Target vs Actual Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={resolutionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis domain={[70, 95]} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="#94a3b8" 
                  strokeDasharray="5 5"
                  name="Target (%)"
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  name="Actual (%)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Citizen Engagement Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Citizen Engagement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {citizenEngagement.map((metric, index) => (
                <div key={index} className="text-center p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">{metric.metric}</p>
                  <p className="text-2xl font-bold mb-1">{metric.value}</p>
                  <p className={`text-sm flex items-center justify-center ${
                    metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.trend === 'up' ? 
                      <TrendingUp className="w-3 h-3 mr-1" /> : 
                      <TrendingDown className="w-3 h-3 mr-1" />
                    }
                    {metric.change}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}