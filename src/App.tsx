import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Login } from './components/Login';
import { OTPVerification } from './components/OTPVerification';
import { LandingPage } from './components/LandingPage';
import { ReportIssue } from './components/ReportIssue';
import { IssueMap } from './components/IssueMap';
import { MyReports } from './components/MyReports';
import { AdminDashboard } from './components/AdminDashboard';
import { AllIssues } from './components/AllIssues';
import { Analytics } from './components/Analytics';
import { Profile } from './components/Profile';
import { AdminSettings } from './components/AdminSettings';
import { CitizenHome } from './components/CitizenHome';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
// import { supabase, authHelpers, type User } from './lib/supabase-local'; // Commented out for demo mode
import { demoAuthHelpers, type User } from './lib/demo-auth';

export default function App() {
  const [currentView, setCurrentView] = useState('login');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [pendingUserData, setPendingUserData] = useState<any>(null);
  const [quickCaptureData, setQuickCaptureData] = useState<{
    imageData: string;
    location?: { lat: number; lng: number };
  } | null>(null);

  // Check for existing session on app load (DEMO MODE)
  useEffect(() => {
    const getSession = async () => {
      try {
        const { data: { session } } = await demoAuthHelpers.getSession();
        if (session?.user) {
          const { data: userProfile, error: profileError } = await demoAuthHelpers.getUserProfile(session.user.id);
          if (userProfile) {
            setCurrentUser(userProfile);
            setIsAdmin(userProfile.user_type === 'admin');
            setIsLoggedIn(true);
            setCurrentView(userProfile.user_type === 'admin' ? 'dashboard' : 'home');
          } else if (profileError) {
            console.warn('Profile fetch error:', profileError);
            // Create fallback profile from auth data
            const fallbackProfile: User = {
              id: session.user.id,
              email: session.user.email || '',
              first_name: session.user.first_name || 'User',
              last_name: session.user.last_name || '',
              phone: session.user.phone || '',
              user_type: session.user.user_type || 'citizen',
              created_at: session.user.created_at || new Date().toISOString(),
              updated_at: session.user.updated_at || new Date().toISOString()
            };
            setCurrentUser(fallbackProfile);
            setIsAdmin(fallbackProfile.user_type === 'admin');
            setIsLoggedIn(true);
            setCurrentView(fallbackProfile.user_type === 'admin' ? 'dashboard' : 'home');
          }
        } else {
          // No session found, ensure we're in logged out state
          setCurrentUser(null);
          setIsAdmin(false);
          setIsLoggedIn(false);
          setCurrentView('login');
        }
      } catch (error) {
        console.error('Session check error:', error);
        toast.error('Demo mode: Session check failed');
      } finally {
        setLoading(false);
      }
    };

    getSession();

    // Listen for auth changes (DEMO MODE)
    const { data: { subscription } } = demoAuthHelpers.onAuthStateChange(async (event, session) => {
      console.log('Demo auth event:', event);
      
      try {
        if (event === 'SIGNED_IN' && session?.user) {
          const { data: userProfile } = await demoAuthHelpers.getUserProfile(session.user.id);
          if (userProfile) {
            setCurrentUser(userProfile);
            setIsAdmin(userProfile.user_type === 'admin');
            setIsLoggedIn(true);
            setCurrentView(userProfile.user_type === 'admin' ? 'dashboard' : 'home');
            toast.success(`Welcome back, ${userProfile.first_name}!`);
          } else {
            // Fallback to auth metadata
            const fallbackProfile: User = {
              id: session.user.id,
              email: session.user.email || '',
              first_name: session.user.first_name || 'User',
              last_name: session.user.last_name || '',
              phone: session.user.phone || '',
              user_type: session.user.user_type || 'citizen',
              created_at: session.user.created_at || new Date().toISOString(),
              updated_at: session.user.updated_at || new Date().toISOString()
            };
            setCurrentUser(fallbackProfile);
            setIsAdmin(fallbackProfile.user_type === 'admin');
            setIsLoggedIn(true);
            setCurrentView(fallbackProfile.user_type === 'admin' ? 'dashboard' : 'home');
            toast.success(`Welcome, ${fallbackProfile.first_name}!`);
          }
        } else if (event === 'SIGNED_OUT') {
          setCurrentUser(null);
          setIsAdmin(false);
          setIsLoggedIn(false);
          setCurrentView('login');
          setQuickCaptureData(null);
          setPendingUserData(null);
        }
      } catch (error) {
        console.error('Demo auth state change error:', error);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { data, error } = await demoAuthHelpers.signIn(email, password);
      
      if (error) {
        toast.error(error.message);
        return;
      }

      if (data.user) {
        const { data: userProfile } = await demoAuthHelpers.getUserProfile(data.user.id);
        if (userProfile) {
          setCurrentUser(userProfile);
          setIsAdmin(userProfile.user_type === 'admin');
          setIsLoggedIn(true);
          setCurrentView(userProfile.user_type === 'admin' ? 'dashboard' : 'home');
          toast.success(`Welcome back, ${userProfile.first_name}!`);
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (email: string, password: string, userData: any) => {
    setLoading(true);
    const { error } = await demoAuthHelpers.signUp(email, password, userData);
    
    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    // For demo mode, complete registration immediately
    if (userData.userType === 'admin') {
      toast.success('Demo admin account created successfully! You can now log in.');
      setCurrentView('login');
    } else {
      // For citizens, show success and redirect to login
      toast.success('Demo account created successfully! You can now log in.');
      setCurrentView('login');
    }
    setLoading(false);
  };

  const handleCitizenRegistration = (userData: any) => {
    // For now, redirect to regular registration
    // In a real app, you might want to implement SMS OTP
    setPendingUserData(userData);
    setCurrentView('otp-verification');
    toast.success('Please complete registration');
  };

  const handleOTPVerificationComplete = async (userData: any) => {
    // Generate a temporary password for the user
    const tempPassword = Math.random().toString(36).slice(-8);
    await handleRegister(userData.email, tempPassword, {
      firstName: userData.firstName,
      lastName: userData.lastName,
      phone: userData.phone,
      userType: 'citizen'
    });
    setPendingUserData(null);
  };

  const handleBackToRegistration = () => {
    setCurrentView('login');
    setPendingUserData(null);
  };

  const handleLogout = async () => {
    try {
      const { error } = await demoAuthHelpers.signOut();
      if (error) {
        toast.error('Error signing out');
      } else {
        // Reset all state
        setCurrentUser(null);
        setIsAdmin(false);
        setIsLoggedIn(false);
        setCurrentView('login');
        setQuickCaptureData(null);
        setPendingUserData(null);
        toast.success('Signed out successfully');
      }
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Error signing out');
    }
  };

  const handleGetStarted = () => {
    setIsAdmin(false);
    setCurrentView('home');
  };

  const handleViewAsAdmin = () => {
    setIsAdmin(true);
    setCurrentView('dashboard');
  };

  const handleReportSubmitted = () => {
    setCurrentView('my-reports');
  };

  const handleQuickCapture = (imageData: string, location?: { lat: number; lng: number }) => {
    setQuickCaptureData({ imageData, location });
    setCurrentView('report');
    toast.success('Photo captured! Fill out the report details.');
  };

  const renderCurrentView = () => {
    if (!isLoggedIn && currentView !== 'landing' && currentView !== 'otp-verification') {
      return <Login onLogin={handleLogin} onRegister={handleRegister} onCitizenRegistration={handleCitizenRegistration} />;
    }

    switch (currentView) {
      case 'login':
        return <Login onLogin={handleLogin} onRegister={handleRegister} onCitizenRegistration={handleCitizenRegistration} />;
      case 'otp-verification':
        return (
          <OTPVerification
            userData={pendingUserData}
            onVerificationComplete={handleOTPVerificationComplete}
            onBack={handleBackToRegistration}
          />
        );
      case 'landing':
        return (
          <LandingPage 
            onGetStarted={handleGetStarted}
            onViewAsAdmin={handleViewAsAdmin}
          />
        );
      case 'home':
        return <CitizenHome onViewChange={setCurrentView} />;
      case 'report':
        return (
          <ReportIssue 
            onReportSubmitted={handleReportSubmitted}
            quickCaptureData={quickCaptureData}
            onQuickCaptureUsed={() => setQuickCaptureData(null)}
          />
        );
      case 'map':
        return <IssueMap isAdmin={isAdmin} />;
      case 'my-reports':
        return <MyReports />;
      case 'dashboard':
        return <AdminDashboard onViewChange={setCurrentView} />;
      case 'all-issues':
        return <AllIssues />;
      case 'analytics':
        return <Analytics />;
      case 'profile':
        return <Profile onLogout={handleLogout} isAdmin={isAdmin} currentUser={currentUser} />;
      case 'settings':
        return <AdminSettings onLogout={handleLogout} />;
      default:
        return <LandingPage onGetStarted={handleGetStarted} onViewAsAdmin={handleViewAsAdmin} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {loading && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading CivicReport...</p>
          </div>
        </div>
      )}
      {isLoggedIn && currentView !== 'landing' && (
        <Navigation 
          activeView={currentView}
          onViewChange={setCurrentView}
          isAdmin={isAdmin}
          onQuickCapture={handleQuickCapture}
        />
      )}
      {renderCurrentView()}
      <Toaster />
    </div>
  );
}