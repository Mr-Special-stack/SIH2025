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
import { supabase, authHelpers, type User } from './lib/supabase-local.ts';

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

  // Check for existing session on app load
  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: userProfile } = await authHelpers.getUserProfile(session.user.id);
        if (userProfile) {
          setCurrentUser(userProfile);
          setIsAdmin(userProfile.user_type === 'admin');
          setIsLoggedIn(true);
          setCurrentView(userProfile.user_type === 'admin' ? 'dashboard' : 'home');
        }
      }
      setLoading(false);
    };

    getSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const { data: userProfile } = await authHelpers.getUserProfile(session.user.id);
        if (userProfile) {
          setCurrentUser(userProfile);
          setIsAdmin(userProfile.user_type === 'admin');
          setIsLoggedIn(true);
          setCurrentView(userProfile.user_type === 'admin' ? 'dashboard' : 'home');
        }
      } else if (event === 'SIGNED_OUT') {
        setCurrentUser(null);
        setIsAdmin(false);
        setIsLoggedIn(false);
        setCurrentView('login');
        setQuickCaptureData(null);
        setPendingUserData(null);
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

    if (data.user) {
      const { data: userProfile } = await authHelpers.getUserProfile(data.user.id);
      if (userProfile) {
        setCurrentUser(userProfile);
        setIsAdmin(userProfile.user_type === 'admin');
        setIsLoggedIn(true);
        setCurrentView(userProfile.user_type === 'admin' ? 'dashboard' : 'home');
        toast.success(`Welcome back, ${userProfile.first_name}!`);
      }
    }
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

    // For admin registration, complete immediately
    if (userData.userType === 'admin') {
      toast.success('Admin account created successfully! Please check your email to verify your account.');
      setCurrentView('login');
    } else {
      // For citizens, show success and redirect to login (email verification required)
      toast.success('Account created successfully! Please check your email to verify your account before logging in.');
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
    const { error } = await authHelpers.signOut();
    if (error) {
      toast.error('Error signing out');
    } else {
      toast.success('Signed out successfully');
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