import { useState, useEffect } from 'react';
import { LocalLogin } from './components/LocalLogin';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import { supabase, authHelpers, type User } from './lib/supabase-local';

export default function LocalApp() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: userProfile } = await authHelpers.getUserProfile(session.user.id);
        if (userProfile) {
          setCurrentUser(userProfile);
          setIsLoggedIn(true);
        }
      }
      setLoading(false);
    };

    getSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth event:', event, session);
      
      if (event === 'SIGNED_IN' && session?.user) {
        const { data: userProfile } = await authHelpers.getUserProfile(session.user.id);
        if (userProfile) {
          setCurrentUser(userProfile);
          setIsLoggedIn(true);
          toast.success(`Welcome back, ${userProfile.first_name}!`);
        }
      } else if (event === 'SIGNED_OUT') {
        setCurrentUser(null);
        setIsLoggedIn(false);
        toast.success('Signed out successfully');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (email: string, password: string) => {
    setLoading(true);
    const { data, error } = await authHelpers.signIn(email, password);
    
    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    // Session handling is done in the auth state change listener
    setLoading(false);
  };

  const handleRegister = async (email: string, password: string, userData: any) => {
    setLoading(true);
    const { data, error } = await authHelpers.signUp(email, password, userData);
    
    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    toast.success('Account created successfully! Please check your email to verify your account.');
    setLoading(false);
  };

  const handleLogout = async () => {
    const { error } = await authHelpers.signOut();
    if (error) {
      toast.error('Error signing out');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background">
        <LocalLogin onLogin={handleLogin} onRegister={handleRegister} />
        <Toaster />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Welcome to CivicReport!</h1>
            <p className="text-muted-foreground">
              Hello, {currentUser?.first_name} {currentUser?.last_name}
            </p>
            <p className="text-sm text-muted-foreground">
              User Type: {currentUser?.user_type}
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold mb-4">Authentication Successful!</h2>
            <div className="space-y-2">
              <p><strong>User ID:</strong> {currentUser?.id}</p>
              <p><strong>Email:</strong> {currentUser?.email}</p>
              <p><strong>Phone:</strong> {currentUser?.phone}</p>
              <p><strong>Account Type:</strong> {currentUser?.user_type}</p>
              <p><strong>Created:</strong> {new Date(currentUser?.created_at || '').toLocaleDateString()}</p>
            </div>
            
            <div className="mt-6">
              <button
                onClick={handleLogout}
                className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg hover:bg-destructive/90 transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>

          <div className="mt-8 bg-blue-50 border border-blue-200 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">🎉 Supabase Integration Working!</h3>
            <p className="text-blue-800 text-sm">
              Your authentication is now connected to Supabase. You can extend this by adding your other components 
              like issue reporting, user management, and real-time features.
            </p>
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  );
}