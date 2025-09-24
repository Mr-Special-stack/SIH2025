import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Shield, Users, ArrowLeft, UserPlus } from 'lucide-react';
import { toast } from 'sonner';

interface LoginProps {
  onLogin: (email: string, password: string) => void;
  onRegister?: (email: string, password: string, userData: any) => void;
  onCitizenRegistration?: (userData: any) => void;
}

export function Login({ onLogin, onRegister, onCitizenRegistration }: LoginProps) {
  const [activeTab, setActiveTab] = useState('citizen');
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [departmentCode, setDepartmentCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  
  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3000); 
      
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    onLogin(email, password);
  };

  const handleRegister = async (userType: 'citizen' | 'admin') => {
    
    if (userType === 'citizen') {
      if (!firstName || !lastName || !email || !phone) {
        toast.error('Please fill in all required fields');
        return;
      }

      const userData = {
        firstName,
        lastName,
        email,
        phone,
        userType: 'citizen'
      };

      
      if (onCitizenRegistration) {
        onCitizenRegistration(userData);
        return;
      }
    }

    
    if (userType === 'admin') {
      if (password !== confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }

      if (!firstName || !lastName || !email || !password) {
        toast.error('Please fill in all required fields');
        return;
      }

      if (!departmentCode) {
        toast.error('Department code is required for admin registration');
        return;
      }

      setIsLoading(true);
      
      const userData = {
        firstName,
        lastName,
        phone: phone || '',
        userType: 'admin'
      };

      if (onRegister) {
        onRegister(email, password, userData);
      }
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setFirstName('');
    setLastName('');
    setPhone('');
    setAddress('');
    setDepartmentCode('');
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    resetForm();
  };

  const demoCredentials = {
    citizen: {
      email: 'citizen@demo.com',
      password: 'demo123'
    },
    admin: {
      email: 'admin@demo.com',
      password: 'admin123'
    }
  };

  const fillDemoCredentials = (userType: 'citizen' | 'admin') => {
    setEmail(demoCredentials[userType].email);
    setPassword(demoCredentials[userType].password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            {isRegistering && (
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMode}
                className="absolute left-4 top-4"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
            )}
            {isRegistering ? (
              <UserPlus className="w-6 h-6 text-primary" />
            ) : null}
          </div>
          <CardTitle className="text-2xl">
            {isRegistering ? 'Join CivicReport' : 'Welcome to CivicReport'}
          </CardTitle>
          <CardDescription>
            {isRegistering 
              ? 'Create your account to start reporting civic issues'
              : 'Your platform for civic engagement and issue reporting'
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="citizen" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Citizen
              </TabsTrigger>
              <TabsTrigger value="admin" className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Admin
              </TabsTrigger>
            </TabsList>

            
            <TabsContent value="citizen" className="space-y-4 mt-6">
              {isRegistering ? (
                // Registration Form
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="citizen-first-name">First Name *</Label>
                      <Input
                        id="citizen-first-name"
                        type="text"
                        placeholder="First name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="citizen-last-name">Last Name *</Label>
                      <Input
                        id="citizen-last-name"
                        type="text"
                        placeholder="Last name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="citizen-reg-email">Email Address *</Label>
                    <Input
                      id="citizen-reg-email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="citizen-phone">Phone Number *</Label>
                    <Input
                      id="citizen-phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-blue-800">
                      We'll send a verification code to your phone number to complete registration.
                    </p>
                  </div>
                  <Button
                    onClick={() => handleRegister('citizen')}
                    disabled={isLoading}
                    className="w-full"
                  >
                    {isLoading ? 'Sending Code...' : 'Continue with Phone Verification'}
                  </Button>
                </div>
              ) : (
                // Login Form
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="citizen-email">Email</Label>
                    <Input
                      id="citizen-email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="citizen-password">Password</Label>
                    <Input
                      id="citizen-password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button
                      onClick={handleLogin}
                      disabled={isLoading}
                      className="w-full"
                    >
                      {isLoading ? 'Signing in...' : 'Sign in as Citizen'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fillDemoCredentials('citizen')}
                      className="w-full"
                    >
                      Use Demo Credentials
                    </Button>
                  </div>
                  <div className="text-center">
                    <Badge variant="outline" className="text-xs">
                      Demo: citizen@demo.com / demo123
                    </Badge>
                  </div>
                </div>
              )}
            </TabsContent>

            {/* ADMIN LOGIN/REGISTER */}
            <TabsContent value="admin" className="space-y-4 mt-6">
              {isRegistering ? (
                // Registration Form
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="admin-first-name">First Name *</Label>
                      <Input
                        id="admin-first-name"
                        type="text"
                        placeholder="First name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-last-name">Last Name *</Label>
                      <Input
                        id="admin-last-name"
                        type="text"
                        placeholder="Last name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-reg-email">Official Email *</Label>
                    <Input
                      id="admin-reg-email"
                      type="email"
                      placeholder="Enter your official email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-dept-code">Department Code *</Label>
                    <Input
                      id="admin-dept-code"
                      type="text"
                      placeholder="Enter department authorization code"
                      value={departmentCode}
                      onChange={(e) => setDepartmentCode(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-phone">Phone Number</Label>
                    <Input
                      id="admin-phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-reg-password">Password *</Label>
                    <Input
                      id="admin-reg-password"
                      type="password"
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-confirm-password">Confirm Password *</Label>
                    <Input
                      id="admin-confirm-password"
                      type="password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-xs text-amber-800">
                      Admin accounts require verification. You'll receive confirmation within 24 hours.
                    </p>
                  </div>
                  <Button
                    onClick={() => handleRegister('admin')}
                    disabled={isLoading}
                    className="w-full"
                  >
                    {isLoading ? 'Creating Account...' : 'Create Admin Account'}
                  </Button>
                </div>
              ) : (
                // Login Form
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="admin-email">Email</Label>
                    <Input
                      id="admin-email"
                      type="email"
                      placeholder="Enter admin email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-password">Password</Label>
                    <Input
                      id="admin-password"
                      type="password"
                      placeholder="Enter admin password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button
                      onClick={() => handleLogin()}
                      disabled={isLoading}
                      variant="default"
                      className="w-full"
                    >
                      {isLoading ? 'Signing in...' : 'Sign in as Admin'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fillDemoCredentials('admin')}
                      className="w-full"
                    >
                      Use Demo Credentials
                    </Button>
                  </div>
                  <div className="text-center">
                    <Badge variant="outline" className="text-xs">
                      Demo: admin@demo.com / admin123
                    </Badge>
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>

        <CardFooter className="text-center">
          {!isRegistering ? (
            <div className="w-full space-y-3">
              <Separator />
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <button 
                  className="text-primary hover:underline font-medium"
                  onClick={toggleMode}
                >
                  Sign up here
                </button>{' '}
                to get started.
              </p>
            </div>
          ) : (
            <div className="w-full space-y-3">
              <Separator />
              <p className="text-sm text-muted-foreground">
                Already have an account?{' '}
                <button 
                  className="text-primary hover:underline font-medium"
                  onClick={toggleMode}
                >
                  Sign in here
                </button>
              </p>
            </div>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}