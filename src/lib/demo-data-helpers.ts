// Demo data helpers for components - replaces Supabase backend calls
import { 
  sampleUsers, 
  sampleIssues, 
  sampleIssueUpdates, 
  sampleAnalytics,
  getSampleIssuesByUserId,
  getSampleIssueById,
  getSampleIssueUpdates,
  getSampleUserById
} from './sample-data';
import { type User } from './demo-auth';

// Demo database helpers
export const demoDbHelpers = {
  // Get issues for a user (admin sees all, citizen sees only their own)
  async getIssues(userId: string, isAdmin: boolean = false) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const issues = getSampleIssuesByUserId(userId, isAdmin);
    return { data: issues, error: null };
  },

  // Get all issues (admin only)
  async getAllIssues() {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const issues = sampleIssues.map(issue => ({
      ...issue,
      reporter: getSampleUserById(issue.reported_by),
      assignee: issue.assigned_to ? getSampleUserById(issue.assigned_to) : null
    }));
    
    return { data: issues, error: null };
  },

  // Get issue by ID
  async getIssueById(issueId: string) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const issue = getSampleIssueById(issueId);
    if (!issue) {
      return { data: null, error: { message: 'Issue not found' } };
    }
    
    return { data: issue, error: null };
  },

  // Create new issue
  async createIssue(issueData: any) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newIssue = {
      id: `demo-issue-${Date.now()}`,
      ...issueData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      resolved_at: null
    };
    
    // Add to sample data (in a real app, this would be persisted)
    sampleIssues.push(newIssue);
    
    return { data: newIssue, error: null };
  },

  // Update issue status
  async updateIssueStatus(issueId: string, status: string, comment?: string, userId?: string) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const issueIndex = sampleIssues.findIndex(issue => issue.id === issueId);
    if (issueIndex === -1) {
      return { data: null, error: { message: 'Issue not found' } };
    }
    
    // Update issue
    sampleIssues[issueIndex] = {
      ...sampleIssues[issueIndex],
      status: status as any,
      updated_at: new Date().toISOString(),
      resolved_at: status === 'resolved' || status === 'closed' ? new Date().toISOString() : null
    };
    
    // Add update record
    if (comment && userId) {
      const update = {
        id: `update-${Date.now()}`,
        issue_id: issueId,
        status: status as any,
        comment,
        updated_by: userId,
        created_at: new Date().toISOString()
      };
      sampleIssueUpdates.push(update);
    }
    
    return { data: sampleIssues[issueIndex], error: null };
  },

  // Get analytics data
  async getAnalytics() {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return { data: sampleAnalytics, error: null };
  }
};

// Demo file helpers
export const demoFileHelpers = {
  // Upload file (demo version - just returns a mock URL)
  async uploadFile(file: File, bucket: string = 'issues') {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return a mock URL for demo purposes
    const mockUrl = `https://demo-storage.example.com/${bucket}/${Date.now()}-${file.name}`;
    return { data: { path: mockUrl }, error: null };
  }
};

// Demo realtime helpers (no-op for demo)
export const demoRealtimeHelpers = {
  subscribeToIssues(callback: (payload: any) => void) {
    // Return a mock subscription that does nothing
    return {
      unsubscribe: () => {}
    };
  }
};

// Demo auth helpers (re-export from demo-auth)
export { demoAuthHelpers as authHelpers } from './demo-auth';
