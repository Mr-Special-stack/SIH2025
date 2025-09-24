import { createClient } from '@supabase/supabase-js'
import { 
  sampleUsers, 
  sampleIssues, 
  sampleIssueUpdates, 
  sampleAnalytics,
  getSampleUserById,
  getSampleIssuesByUserId,
  getSampleIssueById,
  getSampleIssueUpdates
} from './sample-data'

// Environment variables with fallbacks for demo/development
const supabaseUrl = typeof window !== 'undefined' 
  ? (window as any).ENV?.NEXT_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co'
  : 'https://your-project.supabase.co'

const supabaseAnonKey = typeof window !== 'undefined'
  ? (window as any).ENV?.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key-here'
  : 'your-anon-key-here'

// DEMO MODE: Always use mock client with sample data
const createSupabaseClient = () => {
  // Always return mock client for demo purposes
  console.log('🚀 Running in DEMO MODE with sample data');
  return createMockSupabaseClient();
  
  // COMMENTED OUT: Real database connections
  // if (supabaseUrl === 'https://your-project.supabase.co' || supabaseAnonKey === 'your-anon-key-here') {
  //   return createMockSupabaseClient();
  // }
  // 
  // try {
  //   return createClient(supabaseUrl, supabaseAnonKey);
  // } catch (error) {
  //   console.warn('Failed to create Supabase client, using mock client:', error);
  //   return createMockSupabaseClient();
  // }
};

// Mock Supabase client for demo purposes
const createMockSupabaseClient = () => {
  const mockUser = {
    id: 'demo-user-id',
    email: 'demo@user.com',
    user_metadata: {}
  };

  // Store current user in memory for demo
  let currentUser: any = null;
  let currentSession: any = null;

  const mockAuth = {
    getSession: async () => ({ data: { session: currentSession }, error: null }),
    getUser: async () => ({ data: { user: currentUser }, error: null }),
    signUp: async (credentials: any) => {
      const newUser = { 
        ...mockUser, 
        id: 'demo-user-' + Date.now(),
        email: credentials.email,
        user_metadata: credentials.options?.data || {}
      };
      currentUser = newUser;
      currentSession = { user: newUser };
      return { data: { user: newUser, session: currentSession }, error: null };
    },
    signInWithPassword: async (credentials: any) => {
      // Demo credentials
      if (credentials.email === 'citizen@demo.com' && credentials.password === 'demo123') {
        const user = { 
          ...mockUser, 
          id: 'citizen-demo-id',
          email: 'citizen@demo.com',
          user_metadata: { 
            first_name: 'John', 
            last_name: 'Doe', 
            phone: '+1234567890', 
            user_type: 'citizen' 
          }
        };
        currentUser = user;
        currentSession = { user };
        return { data: { user, session: currentSession }, error: null };
      }
      if (credentials.email === 'admin@demo.com' && credentials.password === 'admin123') {
        const user = { 
          ...mockUser, 
          id: 'admin-demo-id',
          email: 'admin@demo.com',
          user_metadata: { 
            first_name: 'Admin', 
            last_name: 'User', 
            phone: '+1234567890', 
            user_type: 'admin' 
          }
        };
        currentUser = user;
        currentSession = { user };
        return { data: { user, session: currentSession }, error: null };
      }
      return { data: { user: null, session: null }, error: { message: 'Invalid credentials' } };
    },
    signOut: async () => {
      currentUser = null;
      currentSession = null;
      return { error: null };
    },
    onAuthStateChange: (callback: any) => {
      return { data: { subscription: { unsubscribe: () => {} } } };
    }
  };

  const mockFrom = (table: string) => ({
    select: (columns?: string) => ({
      eq: (column: string, value: any) => ({
        single: async () => ({ data: null, error: { message: 'Demo mode - Supabase not configured' } }),
        order: (column: string, options?: any) => ({
          then: async (callback: any) => callback({ data: [], error: null })
        })
      }),
      order: (column: string, options?: any) => ({ data: [], error: null }),
      then: async (callback: any) => callback({ data: [], error: null })
    }),
    insert: (data: any) => ({
      select: () => ({
        single: async () => ({ 
          data: { ...data, id: 'demo-' + Date.now() }, 
          error: null 
        })
      })
    }),
    update: (data: any) => ({
      eq: (column: string, value: any) => ({
        select: () => ({
          single: async () => ({ data: { ...data, id: value }, error: null })
        })
      })
    }),
    delete: () => ({
      eq: (column: string, value: any) => ({ data: null, error: null })
    })
  });

  const mockStorage = {
    from: (bucket: string) => ({
      upload: async (path: string, file: File) => ({ 
        data: { path }, 
        error: null 
      }),
      getPublicUrl: (path: string) => ({ 
        data: { publicUrl: URL.createObjectURL(new Blob()) }
      })
    })
  };

  return {
    auth: mockAuth,
    from: mockFrom,
    storage: mockStorage,
    channel: (name: string) => ({
      on: (event: string, filter: any, callback: any) => ({ 
        subscribe: () => ({ unsubscribe: () => {} }) 
      })
    })
  };
};

export const supabase = createSupabaseClient();

// Database types
export interface User {
  id: string
  email: string
  first_name: string
  last_name: string
  phone: string
  user_type: 'citizen' | 'admin'
  created_at: string
  updated_at: string
}

export interface Issue {
  id: string
  title: string
  description: string
  category: string
  priority: 'low' | 'medium' | 'high'
  status: 'reported' | 'in_progress' | 'resolved' | 'closed'
  location_lat: number
  location_lng: number
  address: string
  photo_url?: string
  voice_note_url?: string
  reported_by: string
  assigned_to?: string
  department?: string
  created_at: string
  updated_at: string
  resolved_at?: string
}

export interface IssueUpdate {
  id: string
  issue_id: string
  status: string
  comment: string
  updated_by: string
  created_at: string
}

// Auth helper functions
export const authHelpers = {
  // Sign up with email and password
  async signUp(email: string, password: string, userData: { firstName: string; lastName: string; phone: string; userType: 'citizen' | 'admin' }) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: userData.firstName,
          last_name: userData.lastName,
          phone: userData.phone,
          user_type: userData.userType
        }
      }
    })
    return { data, error }
  },

  // Sign in with email and password
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    return { data, error }
  },

  // Sign out
  async signOut() {
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  // Get current user
  async getCurrentUser() {
    const { data: {user}, error } = await supabase.auth.getUser()
    console.log(user);
    return { user, error }
  },

  // Get user profile - handle demo mode
  async getUserProfile(userId: string) {
    // Use sample data
    const user = getSampleUserById(userId);
    if (user) {
      return { data: user, error: null };
    }
    return { data: null, error: { message: 'User not found' } };
  }
}

// Database helper functions - USING SAMPLE DATA FOR DEMO
export const dbHelpers = {
  // Issues
  async createIssue(issue: Omit<Issue, 'id' | 'created_at' | 'updated_at'>) {
    // Always use sample data for demo
    const newIssue = {
      ...issue,
      id: 'demo-issue-' + Date.now(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    // Add to sample data (in memory only)
    sampleIssues.unshift(newIssue);
    
    return {
      data: newIssue,
      error: null
    };
  },

  async getIssues(userId?: string, isAdmin = false) {
    // Always use sample data for demo
    const issues = getSampleIssuesByUserId(userId || '', isAdmin);
    return { data: issues, error: null };
  },

  async updateIssue(id: string, updates: Partial<Issue>) {
    // Update sample data
    const issueIndex = sampleIssues.findIndex(issue => issue.id === id);
    if (issueIndex !== -1) {
      sampleIssues[issueIndex] = {
        ...sampleIssues[issueIndex],
        ...updates,
        updated_at: new Date().toISOString()
      };
      return { data: sampleIssues[issueIndex], error: null };
    }
    return { data: null, error: { message: 'Issue not found' } };
  },

  async deleteIssue(id: string) {
    // Remove from sample data
    const issueIndex = sampleIssues.findIndex(issue => issue.id === id);
    if (issueIndex !== -1) {
      sampleIssues.splice(issueIndex, 1);
      return { data: null, error: null };
    }
    return { data: null, error: { message: 'Issue not found' } };
  },

  // Issue Updates
  async createIssueUpdate(update: Omit<IssueUpdate, 'id' | 'created_at'>) {
    const newUpdate = {
      ...update,
      id: 'update-' + Date.now(),
      created_at: new Date().toISOString()
    };
    
    // Add to sample data
    sampleIssueUpdates.push(newUpdate);
    
    return { data: newUpdate, error: null };
  },

  async getIssueUpdates(issueId: string) {
    const updates = getSampleIssueUpdates(issueId);
    return { data: updates, error: null };
  },

  // Analytics
  async getIssueStats() {
    return { data: sampleAnalytics, error: null };
  },

  async getDepartmentStats() {
    return { data: sampleAnalytics.departmentStats, error: null };
  }
}

// File upload helpers
export const fileHelpers = {
  async uploadImage(file: File, bucket = 'issue-photos'): Promise<{ url?: string; error?: any }> {
    // In demo mode, return a mock URL
    if (supabaseUrl === 'https://your-project.supabase.co') {
      return {
        url: URL.createObjectURL(file)
      };
    }

    const fileExt = file.name.split('.').pop()
    const fileName = `${Date.now()}.${fileExt}`
    const filePath = `${fileName}`

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file)

    if (error) {
      return { error }
    }

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath)

    return { url: publicUrl }
  },

  async uploadAudio(file: File, bucket = 'voice-notes'): Promise<{ url?: string; error?: any }> {
    // In demo mode, return a mock URL
    if (supabaseUrl === 'https://your-project.supabase.co') {
      return {
        url: URL.createObjectURL(file)
      };
    }

    const fileExt = file.name.split('.').pop()
    const fileName = `${Date.now()}.${fileExt}`
    const filePath = `${fileName}`

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file)

    if (error) {
      return { error }
    }

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath)

    return { url: publicUrl }
  }
}

// Real-time subscriptions
export const realtimeHelpers = {
  subscribeToIssues(callback: (payload: any) => void) {
    return supabase
      .channel('issues')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'issues' }, 
        callback
      )
      .subscribe()
  },

  subscribeToIssueUpdates(issueId: string, callback: (payload: any) => void) {
    return supabase
      .channel(`issue-updates-${issueId}`)
      .on('postgres_changes', 
        { event: 'INSERT', schema: 'public', table: 'issue_updates', filter: `issue_id=eq.${issueId}` }, 
        callback
      )
      .subscribe()
  }
}