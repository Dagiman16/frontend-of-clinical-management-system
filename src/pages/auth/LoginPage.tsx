// src/pages/LoginPage.tsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';
import { LogIn, Mail, Lock, User, Hospital, Heart, Activity, Shield, Sparkles, CheckCircle, AlertCircle, Wifi, WifiOff } from 'lucide-react';
import { useSettingsStore } from '@/store/settings-store';

function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuthStore();
  const { theme } = useSettingsStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formErrors, setFormErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  // Clear any existing errors when component mounts
  useEffect(() => {
    clearError();
  }, [clearError]);

  const validateForm = () => {
    const newErrors: {
      email?: string;
      password?: string;
    } = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous errors
    clearError();
    setFormErrors({});
    
    if (!validateForm()) {
      return;
    }
    
    try {
      const result = await login(email, password);
      
      if (result.success) {
        toast.success('Login successful!', {
          description: 'Welcome to WU-CMS Dashboard',
          duration: 3000,
        });
        navigate('/');
      } else {
        // Error is already set in the store, no need to show toast
        // The error will be displayed in the form
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('An unexpected error occurred', {
        description: 'Please try again later.',
      });
    }
  };

  const getErrorIcon = () => {
    if (!error) return null;
    
    switch (error.type) {
      case 'network':
        return <WifiOff className="w-4 h-4" />;
      case 'credentials':
        return <Shield className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getErrorVariant = () => {
    if (!error) return 'default';
    
    switch (error.type) {
      case 'network':
        return 'destructive';
      case 'credentials':
        return 'destructive';
      case 'validation':
        return 'default';
      default:
        return 'destructive';
    }
  };

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Clear field errors when user starts typing
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (formErrors.email) {
      setFormErrors({ ...formErrors, email: undefined });
    }
    if (error) {
      clearError();
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (formErrors.password) {
      setFormErrors({ ...formErrors, password: undefined });
    }
    if (error) {
      clearError();
    }
  };

  return (
    <div className={`min-h-screen flex ${theme === 'dark' ? 'dark' : ''}`}>
      {/* Left Side - Image and Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-purple-600 via-blue-500 to-cyan-500 animate-gradient">
        {/* Clinic Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1200&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex flex-col items-center justify-center w-full p-12 text-white">
          <div className={`mb-8 ${mounted ? 'animate-bounce-in' : 'opacity-0'}`}>
            <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-6 animate-float">
              <LogIn className="w-20 h-20 text-white" />
            </div>
          </div>
          <div className={`text-center space-y-4 ${mounted ? 'animate-slide-in-up delay-200' : 'opacity-0'}`}>
            <h1 className="text-5xl font-bold mb-2">Welcome Back!</h1>
            <p className="text-xl text-white/90">Access Your Dashboard</p>
            <p className="text-lg text-white/80">Woldia University Clinical Management System</p>
          </div>
          
          {/* Floating Icons */}
          <div className="absolute top-20 right-20 animate-float delay-300">
            <Hospital className="w-8 h-8 text-white/30" />
          </div>
          <div className="absolute bottom-32 left-32 animate-float delay-500">
            <Heart className="w-10 h-10 text-white/30" />
          </div>
          <div className="absolute top-1/2 left-20 animate-pulse-slow">
            <Activity className="w-12 h-12 text-white/20" />
          </div>
          <div className="absolute bottom-20 right-32 animate-float delay-400">
            <Sparkles className="w-8 h-8 text-white/30" />
          </div>

          {/* Features List */}
          <div className={`mt-12 space-y-4 w-full max-w-md ${mounted ? 'animate-slide-in-up delay-400' : 'opacity-0'}`}>
            <div className="flex items-center gap-3 text-white/90">
              <CheckCircle className="w-5 h-5 text-white animate-pulse-slow" />
              <span>JWT Secure Authentication</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <CheckCircle className="w-5 h-5 text-white animate-pulse-slow delay-200" />
              <span>Role-Based Access Control</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <CheckCircle className="w-5 h-5 text-white animate-pulse-slow delay-400" />
              <span>Real-time System Monitoring</span>
            </div>
          </div>
        </div>
        
        {/* Decorative Circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mt-48 animate-pulse-slow" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/10 rounded-full -mr-36 -mb-36 animate-pulse-slow delay-300" />
      </div>

      {/* Mobile Background with Animation */}
      <div className="lg:hidden fixed inset-0 bg-gradient-to-br from-purple-600 via-blue-500 to-cyan-500 animate-gradient -z-10">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1200&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-background overflow-y-auto min-h-screen">
        <div className={`w-full max-w-md ${mounted ? 'animate-slide-in-up lg:animate-slide-in-left' : 'opacity-0'}`}>
          {/* Mobile Logo with Enhanced Animation */}
          <div className="lg:hidden text-center mb-6 sm:mb-8 animate-slide-in-down">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-2xl animate-scale-in hover:scale-110 transition-transform">
                <LogIn className="w-12 h-12 sm:w-14 sm:h-14 text-white animate-pulse-slow" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
              WU-CMS
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">Woldia University Clinical Management System</p>
            {/* Mobile Feature Pills */}
            <div className="flex flex-wrap justify-center gap-2 mt-4 animate-fade-in delay-300">
              <span className="px-3 py-1 text-xs bg-purple-500/10 text-purple-500 rounded-full">JWT Auth</span>
              <span className="px-3 py-1 text-xs bg-cyan-500/10 text-cyan-500 rounded-full">Secure Login</span>
              <span className="px-3 py-1 text-xs bg-blue-500/10 text-blue-500 rounded-full">Admin Dashboard</span>
            </div>
          </div>

          <Card className="shadow-2xl border-2 hover-lift animate-scale-in backdrop-blur-sm bg-card/95 lg:bg-card">
            <CardHeader className="space-y-1">
              <CardTitle className="text-3xl font-bold text-center bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
                Login Here
              </CardTitle>
              <CardDescription className="text-center text-base">
                Enter your credentials to access your Dashboard
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                {/* Global Error Alert */}
                {error && (
                  <Alert variant={getErrorVariant()} className="animate-slide-in-down">
                    {getErrorIcon()}
                    <AlertDescription className="ml-2">
                      {error.message}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2 animate-fade-in">
                  <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                  <div className="relative group">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-purple-500 transition-colors z-10" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="abebe@gmail.com"
                      value={email}
                      onChange={handleEmailChange}
                      className={`pl-11 text-base sm:text-sm transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                        formErrors.email ? 'border-destructive focus:ring-destructive' : ''
                      }`}
                      disabled={isLoading}
                      autoComplete="email"
                    />
                  </div>
                  {formErrors.email && (
                    <p className="text-sm text-destructive animate-slide-in-down">{formErrors.email}</p>
                  )}
                </div>

                <div className="space-y-2 animate-fade-in delay-100">
                  <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                  <div className="relative group">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-purple-500 transition-colors z-10" />
                    <Input
                      id="password"
                      type="password"
                      placeholder=" password here"
                      value={password}
                      onChange={handlePasswordChange}
                      className={`pl-11 text-base sm:text-sm transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                        formErrors.password ? 'border-destructive focus:ring-destructive' : ''
                      }`}
                      disabled={isLoading}
                      autoComplete="current-password"
                    />
                  </div>
                  {formErrors.password && (
                    <p className="text-sm text-destructive animate-slide-in-down">{formErrors.password}</p>
                  )}
                  <div className="text-right text-sm animate-fade-in delay-200">
                    <Link
                      to="/forgot-password"
                      className="text-purple-500 hover:text-purple-600 hover:underline font-medium transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>
                </div>

                {/* Default Credentials Helper */}
                
               
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95 animate-fade-in delay-300 text-base sm:text-sm py-6 sm:py-2"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4 mr-2" />
                      Login to Dashboard
                    </>
                  )}
                </Button>
                <div className="text-sm text-center text-muted-foreground animate-fade-in delay-400">
                 don't have an account ?{' '}
                  <Link 
                    to="/support" 
                    className="text-purple-500 hover:text-purple-600 hover:underline font-medium transition-colors"
                  >
                   signup here 
                  </Link>
                </div>
              </CardFooter>
            </form>
          </Card>

       
        </div>
      </div>
    </div>
  );
}

export default LoginPage;