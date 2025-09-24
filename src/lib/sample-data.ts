// Sample data for demo functionality
export const sampleUsers = [
  {
    id: 'citizen-demo-id',
    email: 'citizen@demo.com',
    first_name: 'SugerCoded',
    last_name: '06',
    phone: '+1234567890',
    user_type: 'citizen' as const,
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 'admin-demo-id',
    email: 'admin@demo.com',
    first_name: 'Admin',
    last_name: 'User',
    phone: '+1234567891',
    user_type: 'admin' as const,
    created_at: '2024-01-01T10:00:00Z',
    updated_at: '2024-01-01T10:00:00Z'
  },
  {
    id: 'citizen-2-id',
    email: 'jane@demo.com',
    first_name: 'Jane',
    last_name: 'Smith',
    phone: '+1234567892',
    user_type: 'citizen' as const,
    created_at: '2024-01-20T10:00:00Z',
    updated_at: '2024-01-20T10:00:00Z'
  }
];

export const sampleIssues = [
  {
    id: 'issue-1',
    title: 'Pothole on Main Street',
    description: 'Large pothole causing traffic issues and potential damage to vehicles. Located near the intersection of Main Street and Oak Avenue.',
    category: 'Road & Traffic',
    priority: 'high' as const,
    status: 'reported' as const,
    location_lat: 40.7128,
    location_lng: -74.0060,
    address: '123 Main Street, New Delhi',
    photo_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    reported_by: 'citizen-demo-id',
    assigned_to: 'admin-demo-id',
    department: 'Public Works',
    created_at: '2024-01-25T09:30:00Z',
    updated_at: '2024-01-25T09:30:00Z',
    resolved_at: null
  },
  {
    id: 'issue-2',
    title: 'Broken Street Light',
    description: 'Street light has been flickering and completely went out last night. This is a safety concern for pedestrians.',
    category: 'Street Lighting',
    priority: 'medium' as const,
    status: 'in_progress' as const,
    location_lat: 40.7589,
    location_lng: -73.9851,
    address: '456 near paschim vihar extension',
    photo_url: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400',
    reported_by: 'citizen-2-id',
    assigned_to: 'admin-demo-id',
    department: 'Utilities',
    created_at: '2024-01-24T18:45:00Z',
    updated_at: '2024-01-26T14:20:00Z',
    resolved_at: null
  },
  {
    id: 'issue-3',
    title: 'Garbage Collection Missed',
    description: 'Garbage collection was missed on our street this week. Bins are overflowing and creating odor issues.',
    category: 'Waste Management',
    priority: 'medium' as const,
    status: 'resolved' as const,
    location_lat: 40.7505,
    location_lng: -73.9934,
    address: '789 akshardham metro station, new delhi',
    photo_url: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400',
    reported_by: 'citizen-demo-id',
    assigned_to: 'admin-demo-id',
    department: 'Sanitation',
    created_at: '2024-01-22T11:15:00Z',
    updated_at: '2024-01-28T16:30:00Z',
    resolved_at: '2024-01-28T16:30:00Z'
  },
  {
    id: 'issue-4',
    title: 'Water Leak on Sidewalk',
    description: 'Water is leaking from underground pipe onto the sidewalk, creating a slippery surface and potential hazard.',
    category: 'Water & Drainage',
    priority: 'high' as const,
    status: 'reported' as const,
    location_lat: 40.7614,
    location_lng: -73.9776,
    address: '321 xyz lane block 2, kirti nagar ',
    photo_url: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
    reported_by: 'citizen-2-id',
    assigned_to: null,
    department: 'Water Department',
    created_at: '2024-01-26T08:20:00Z',
    updated_at: '2024-01-26T08:20:00Z',
    resolved_at: null
  },
  {
    id: 'issue-5',
    title: 'Damaged Playground Equipment',
    description: 'The swing set in the local park has broken chains and needs immediate repair for child safety.',
    category: 'Parks & Recreation',
    priority: 'high' as const,
    status: 'in_progress' as const,
    location_lat: 40.7829,
    location_lng: -73.9654,
    address: 'PP-BLOCK park , pitampura , new delhi',
    photo_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
    reported_by: 'citizen-demo-id',
    assigned_to: 'admin-demo-id',
    department: 'Parks & Recreation',
    created_at: '2024-01-23T15:30:00Z',
    updated_at: '2024-01-27T10:15:00Z',
    resolved_at: null
  },
  {
    id: 'issue-6',
    title: 'Noise Complaint - Construction',
    description: 'Construction work is happening outside permitted hours, causing disturbance to residents.',
    category: 'Building & Construction',
    priority: 'low' as const,
    status: 'closed' as const,
    location_lat: 40.7505,
    location_lng: -73.9934,
    address: '555 Near sbi bank , 1234 house umber , Punjabibagh',
    photo_url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400',
    reported_by: 'citizen-2-id',
    assigned_to: 'admin-demo-id',
    department: 'Building Department',
    created_at: '2024-01-20T07:00:00Z',
    updated_at: '2024-01-25T17:45:00Z',
    resolved_at: '2024-01-25T17:45:00Z'
  }
];

export const sampleIssueUpdates = [
  {
    id: 'update-1',
    issue_id: 'issue-2',
    status: 'in_progress',
    comment: 'Work order created and assigned to maintenance team. Expected completion within 3 business days.',
    updated_by: 'admin-demo-id',
    created_at: '2024-01-25T10:30:00Z'
  },
  {
    id: 'update-2',
    issue_id: 'issue-2',
    status: 'in_progress',
    comment: 'Maintenance team has identified the issue. New LED fixture ordered and will be installed tomorrow.',
    updated_by: 'admin-demo-id',
    created_at: '2024-01-26T14:20:00Z'
  },
  {
    id: 'update-3',
    issue_id: 'issue-3',
    status: 'resolved',
    comment: 'Garbage collection has been rescheduled for tomorrow. Additional truck dispatched to handle overflow.',
    updated_by: 'admin-demo-id',
    created_at: '2024-01-28T16:30:00Z'
  },
  {
    id: 'update-4',
    issue_id: 'issue-5',
    status: 'in_progress',
    comment: 'Safety inspection completed. New swing chains ordered and will be installed by end of week.',
    updated_by: 'admin-demo-id',
    created_at: '2024-01-27T10:15:00Z'
  },
  {
    id: 'update-5',
    issue_id: 'issue-6',
    status: 'closed',
    comment: 'Construction company has been issued a warning and work hours have been adjusted. Issue resolved.',
    updated_by: 'admin-demo-id',
    created_at: '2024-01-25T17:45:00Z'
  }
];

export const sampleAnalytics = {
  totalIssues: 6,
  resolvedIssues: 2,
  inProgressIssues: 3,
  reportedIssues: 1,
  closedIssues: 1,
  categoryBreakdown: {
    'Road & Traffic': 1,
    'Street Lighting': 1,
    'Waste Management': 1,
    'Water & Drainage': 1,
    'Parks & Recreation': 1,
    'Building & Construction': 1
  },
  priorityBreakdown: {
    'high': 3,
    'medium': 2,
    'low': 1
  },
  statusBreakdown: {
    'reported': 1,
    'in_progress': 3,
    'resolved': 1,
    'closed': 1
  },
  monthlyTrends: [
    { month: 'Jan 2024', issues: 6, resolved: 2 },
    { month: 'Dec 2023', issues: 8, resolved: 6 },
    { month: 'Nov 2023', issues: 5, resolved: 4 },
    { month: 'Oct 2023', issues: 7, resolved: 5 }
  ],
  departmentStats: {
    'Public Works': { total: 1, resolved: 0, inProgress: 0 },
    'Utilities': { total: 1, resolved: 0, inProgress: 1 },
    'Sanitation': { total: 1, resolved: 1, inProgress: 0 },
    'Water Department': { total: 1, resolved: 0, inProgress: 0 },
    'Parks & Recreation': { total: 1, resolved: 0, inProgress: 1 },
    'Building Department': { total: 1, resolved: 0, inProgress: 0 }
  }
};

// Helper functions for sample data
export const getSampleUserById = (id: string) => {
  return sampleUsers.find(user => user.id === id);
};

export const getSampleIssuesByUserId = (userId: string, isAdmin: boolean = false) => {
  if (isAdmin) {
    return sampleIssues.map(issue => ({
      ...issue,
      reporter: getSampleUserById(issue.reported_by),
      assignee: issue.assigned_to ? getSampleUserById(issue.assigned_to) : null
    }));
  }
  return sampleIssues
    .filter(issue => issue.reported_by === userId)
    .map(issue => ({
      ...issue,
      reporter: getSampleUserById(issue.reported_by),
      assignee: issue.assigned_to ? getSampleUserById(issue.assigned_to) : null
    }));
};

export const getSampleIssueById = (id: string) => {
  const issue = sampleIssues.find(issue => issue.id === id);
  if (!issue) return null;
  
  return {
    ...issue,
    reporter: getSampleUserById(issue.reported_by),
    assignee: issue.assigned_to ? getSampleUserById(issue.assigned_to) : null
  };
};

export const getSampleIssueUpdates = (issueId: string) => {
  return sampleIssueUpdates
    .filter(update => update.issue_id === issueId)
    .map(update => ({
      ...update,
      updater: getSampleUserById(update.updated_by)
    }));
};
