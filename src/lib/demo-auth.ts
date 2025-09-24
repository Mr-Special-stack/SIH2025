// Demo authentication system - replaces Supabase backend
import { sampleUsers } from './sample-data';

// User type definition (moved from sample-data to avoid circular imports)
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

// Demo user types
export interface DemoUser extends User {
  password?: string; // For demo purposes only
}

// Demo users with passwords for testing
const demoUsers: DemoUser[] = [
  {
    ...sampleUsers[0], // citizen@demo.com
    password: 'demo123'
  },
  {
    ...sampleUsers[1], // admin@demo.com
    password: 'admin123'
  },
  {
    ...sampleUsers[2], // jane@demo.com
    password: 'demo123'
  }
];

// Demo authentication state
let currentDemoUser: DemoUser | null = null;
let isDemoMode = true;

// Function to get current user synchronously (for components that need it)
export const getCurrentDemoUser = () => currentDemoUser;

// Demo auth helpers
export const demoAuthHelpers = {
  // Sign up with email and password (demo version)
  async signUp(email: string, password: string, userData: { firstName: string; lastName: string; phone: string; userType: 'citizen' | 'admin' }) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = demoUsers.find(user => user.email === email);
    if (existingUser) {
      return { 
        data: null, 
        error: { message: 'User with this email already exists' } 
      };
    }

    // Create new demo user
    const newUser: DemoUser = {
      id: `demo-${Date.now()}`,
      email,
      password,
      first_name: userData.firstName,
      last_name: userData.lastName,
      phone: userData.phone,
      user_type: userData.userType,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    demoUsers.push(newUser);
    currentDemoUser = newUser;

    return { 
      data: { user: newUser }, 
      error: null 
    };
  },

  // Sign in with email and password (demo version)
  async signIn(email: string, password: string) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = demoUsers.find(u => u.email === email && u.password === password);
    if (!user) {
      return { 
        data: null, 
        error: { message: 'Invalid email or password' } 
      };
    }

    currentDemoUser = user;
    return { 
      data: { user }, 
      error: null 
    };
  },

  // Sign out (demo version)
  async signOut() {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    currentDemoUser = null;
    return { error: null };
  },

  // Get current user (demo version)
  async getCurrentUser() {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return { 
      user: currentDemoUser, 
      error: null 
    };
  },

  // Get user profile (demo version)
  async getUserProfile(userId: string) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const user = demoUsers.find(u => u.id === userId);
    if (!user) {
      return { 
        data: null, 
        error: { message: 'User not found' } 
      };
    }

    return { 
      data: user, 
      error: null 
    };
  },

  // Get session (demo version)
  async getSession() {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      data: {
        session: currentDemoUser ? {
          user: currentDemoUser,
          access_token: 'demo-token',
          refresh_token: 'demo-refresh-token'
        } : null
      },
      error: null
    };
  },

  // Auth state change listener (demo version)
  onAuthStateChange(callback: (event: string, session: any) => void) {
    // Return a mock subscription object
    return {
      data: {
        subscription: {
          unsubscribe: () => {} // No-op for demo
        }
      }
    };
  }
};

// Export demo mode flag
export { isDemoMode };
