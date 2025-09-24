import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Shield, Timer } from 'lucide-react';
import { toast } from 'sonner';

interface OTPVerificationProps {
  userData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  onVerificationComplete: (userData: any) => void;
  onBack: () => void;
}

export function OTPVerification({ userData, onVerificationComplete, onBack }: OTPVerificationProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value !== '' && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const otpValue = otp.join('');
    
    if (otpValue.length !== 6) {
      toast.error('Please enter the complete 6-digit OTP');
      return;
    }

    setIsLoading(true);

    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      
      // For demo purposes, accept any 6-digit OTP
      if (otpValue === '123456' || otpValue.length === 6) {
        toast.success('Phone number verified successfully!');
        onVerificationComplete({
          ...userData,
          isVerified: true,
          verifiedAt: new Date().toISOString()
        });
      } else {
        toast.error('Invalid OTP. Please try again.');
      }
    }, 2000);
  };

  const handleResendOtp = () => {
    setTimeLeft(300);
    setCanResend(false);
    toast.success('New OTP sent to your phone number');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="absolute left-4 top-4"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-2xl">Verify Your Phone</CardTitle>
          <CardDescription>
            We've sent a 6-digit verification code to<br />
            <span className="font-medium">{userData.phone}</span>
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Label className="text-center block">Enter Verification Code</Label>
            <div className="flex gap-2 justify-center">
              {otp.map((digit, index) => (
                <Input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-12 text-center text-lg font-medium"
                />
              ))}
            </div>
          </div>

          <div className="text-center space-y-2">
            {timeLeft > 0 ? (
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Timer className="w-4 h-4" />
                Code expires in {formatTime(timeLeft)}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Code expired
              </p>
            )}
            
            {canResend ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleResendOtp}
                className="text-primary"
              >
                Resend OTP
              </Button>
            ) : (
              <p className="text-sm text-muted-foreground">
                Didn't receive the code? Wait {formatTime(timeLeft)} to resend
              </p>
            )}
          </div>

          <Button
            onClick={handleVerifyOtp}
            disabled={isLoading || otp.join('').length !== 6}
            className="w-full"
          >
            {isLoading ? 'Verifying...' : 'Verify & Continue'}
          </Button>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs text-blue-800">
              <strong>Demo:</strong> Use any 6-digit code to verify (e.g., 123456)
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}