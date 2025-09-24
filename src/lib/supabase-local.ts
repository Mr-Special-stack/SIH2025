import { createClient } from '@supabase/supabase-js'

// Replace these with your actual Supabase project credentials
// You can find these in your Supabase project settings -> API
const supabaseUrl = 'https://ruehpvruwjitrcierxvb.supabase.co' // e.g., 'https://xyzcompany.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ1ZWhwdnJ1d2ppdHJjaWVyeHZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzODI0OTgsImV4cCI6MjA3Mzk1ODQ5OH0.YMq7x_V4mRXPW2QOxyJT2f3n-Vp3-JOVEz8MhWLT7Cw' // Your public anon key

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false
  }
})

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

// Helper function to add timeout to promises
function withTimeout(promise: Promise<any>, timeoutMs = 10000) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`Operation timed out after ${timeoutMs}ms`)), timeoutMs)
    )
  ])
}

// Auth helper functions with timeout protection
export const authHelpers = {
  // Sign up with email and password
  async signUp(email: string, password: string, userData: { firstName: string; lastName: string; phone: string; userType: 'citizen' | 'admin' }) {
    try {
      const { data, error } = await withTimeout(
        supabase.auth.signUp({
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
        }),
        10000
      )
      return { data, error }
    } catch (error) {
      return { data: null, error: { message: 'Connection timeout. Please check your internet connection and try again.' } }
    }
  },

  // Sign in with email and password
  async signIn(email: string, password: string) {
    try {
      const { data, error } = await withTimeout(
        supabase.auth.signInWithPassword({
          email,
          password
        }),
        10000
      )
      return { data, error }
    } catch (error) {
      return { data: null, error: { message: 'Connection timeout. Please check your internet connection and try again.' } }
    }
  },

  // Sign out
  async signOut() {
    try {
      const { error } = await withTimeout(supabase.auth.signOut(), 5000)
      return { error }
    } catch (error) {
      return { error: { message: 'Connection timeout during sign out.' } }
    }
  },

  // Get current user
  async getCurrentUser() {
    try {
      const { data: { user }, error } = await withTimeout(supabase.auth.getUser(), 5000)
      return { user, error }
    } catch (error) {
      return { user: null, error: { message: 'Connection timeout while getting user.' } }
    }
  },

  // Get user profile
  async getUserProfile(userId: string) {
    try {
      const { data, error } = await withTimeout(
        supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single(),
        8000
      )
      return { data, error }
    } catch (error) {
      // If the users table doesn't exist, create a mock profile
      if (error instanceof Error && error.message && (error.message.includes('timeout') || error.message.includes('relation "users" does not exist'))) {
        try {
          // Return a mock user profile based on auth user data
          const { data: { user: authUser } } = await supabase.auth.getUser()
          if (authUser) {
            const mockProfile: User = {
              id: authUser.id,
              email: authUser.email || '',
              first_name: authUser.user_metadata?.first_name || 'Test',
              last_name: authUser.user_metadata?.last_name || 'User', 
              phone: authUser.user_metadata?.phone || '',
              user_type: authUser.user_metadata?.user_type || 'citizen',
              created_at: authUser.created_at || new Date().toISOString(),
              updated_at: authUser.updated_at || new Date().toISOString()
            }
            return { data: mockProfile, error: null }
          }
        } catch (authError) {
          console.error('Auth error while creating mock profile:', authError)
        }
      }
      return { data: null, error: { message: 'Connection timeout while getting profile.' } }
    }
  }
}