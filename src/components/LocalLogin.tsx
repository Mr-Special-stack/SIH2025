import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Shield, Users, ArrowLeft, UserPlus } from 'lucide-react';
import { toast } from 'sonner';

interface LocalLoginProps {
  onLogin: (email: string, password: string) => void;
  onRegister?: (email: string, password: string, userData: any) => void;
}

export function LocalLogin({ onLogin, onRegister }: LocalLoginProps) {
  const [activeTab, setActiveTab] = useState('citizen');
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    onLogin(email, password);
  };

  const handleRegister = async (userType: 'citizen' | 'admin') => {
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (!firstName || !lastName || !email || !password) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    
    const userData = {
      firstName,
      lastName,
      phone: phone || '',
      userType
    };

    if (onRegister) {
      onRegister(email, password, userData);
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setFirstName('');
    setLastName('');
    setPhone('');
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    resetForm();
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

            {/* CITIZEN LOGIN/REGISTER */}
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
                    <Label htmlFor="citizen-phone">Phone Number</Label>
                    <Input
                      id="citizen-phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="citizen-reg-password">Password *</Label>
                    <Input
                      id="citizen-reg-password"
                      type="password"
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="citizen-confirm-password">Confirm Password *</Label>
                    <Input
                      id="citizen-confirm-password"
                      type="password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>
                  <Button
                    onClick={() => handleRegister('citizen')}
                    disabled={isLoading}
                    className="w-full"
                  >
                    {isLoading ? 'Creating Account...' : 'Create Citizen Account'}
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
                  <Button
                    onClick={handleLogin}
                    disabled={isLoading}
                    className="w-full"
                  >
                    {isLoading ? 'Signing in...' : 'Sign in as Citizen'}
                  </Button>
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
                  <Button
                    onClick={handleLogin}
                    disabled={isLoading}
                    variant="default"
                    className="w-full"
                  >
                    {isLoading ? 'Signing in...' : 'Sign in as Admin'}
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>

        <CardContent className="text-center pt-0">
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
        </CardContent>
      </Card>
    </div>
  );
}