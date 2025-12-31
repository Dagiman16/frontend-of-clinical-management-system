import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Mail, ArrowLeft, CheckCircle, Hospital, Send } from 'lucide-react';
import { useSettingsStore } from '@/store/settings-store';
import { api } from '@/lib/api';

function ForgotPasswordPage() {
  const { theme } = useSettingsStore();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ email?: string }>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const validateForm = () => {
    const newErrors: { email?: string } = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    try {
      await api.auth.forgotPassword(email);
      
      toast.success('Password reset email sent!', {
        description: 'Please check your email for reset instructions.',
      });
      setIsSubmitted(true);
    } catch (error) {
      toast.error('An error occurred', {
        description: 'Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 sm:p-6 ${theme === 'dark' ? 'dark' : ''}`}>
      {/* Mobile Background with Animation */}
      <div className="lg:hidden fixed inset-0 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 animate-gradient -z-10">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Mobile Logo */}
        <div className="lg:hidden text-center mb-6 sm:mb-8 animate-slide-in-down">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-2xl animate-scale-in hover:scale-110 transition-transform">
              <Hospital className="w-12 h-12 sm:w-14 sm:h-14 text-white animate-pulse-slow" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
            WU-CMS
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">Woldia University Clinical Management System</p>
        </div>

        <Card className={`shadow-2xl border-2 hover-lift animate-scale-in backdrop-blur-sm bg-card/95 lg:bg-card ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          {!isSubmitted ? (
            <>
              <CardHeader className="space-y-1">
                <CardTitle className="text-3xl font-bold text-center bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
                  Forgot Password?
                </CardTitle>
                <CardDescription className="text-center text-base">
                  Enter your email address and we'll send you a link to reset your password
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleSubmit}>
                <CardContent className="space-y-5">
                  <div className="space-y-2 animate-fade-in">
                    <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                    <div className="relative group">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-cyan-500 transition-colors" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                      className={`pl-11 text-base sm:text-sm transition-all focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 ${
                        errors.email ? 'border-destructive focus:ring-destructive' : ''
                      }`}
                      disabled={isLoading}
                      autoComplete="email"
                    />
                    </div>
                    {errors.email && (
                      <p className="text-sm text-destructive animate-slide-in-down">{errors.email}</p>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95 animate-fade-in delay-200 text-base sm:text-sm py-6 sm:py-2"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Reset Link
                      </>
                    )}
                  </Button>
                  <Link
                    to="/login"
                    className="text-sm text-center text-cyan-500 hover:text-cyan-600 hover:underline font-medium transition-colors flex items-center justify-center gap-2 animate-fade-in delay-300"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Login
                  </Link>
                </CardFooter>
              </form>
            </>
          ) : (
            <div className="p-8 text-center animate-bounce-in">
              <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6 animate-scale-in">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <CardTitle className="text-2xl font-bold mb-2">Check Your Email</CardTitle>
              <CardDescription className="mb-6">
                We've sent a password reset link to <strong>{email}</strong>
              </CardDescription>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Didn't receive the email? Check your spam folder or try again.
                </p>
                <div className="flex flex-col gap-3">
                  <Button
                    onClick={() => {
                      setIsSubmitted(false);
                      setEmail('');
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Resend Email
                  </Button>
                  <Link to="/login">
                    <Button variant="ghost" className="w-full">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back to Login
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </Card>

        <p className="text-xs text-center text-muted-foreground mt-6 animate-fade-in delay-400">
          Remember your password?{' '}
          <Link to="/login" className="text-cyan-500 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;

