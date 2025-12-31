import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { UserPlus, Mail, Lock, User, Hospital, Heart, Activity, Shield, Sparkles, CheckCircle } from 'lucide-react';
import { useSettingsStore } from '@/store/settings-store';

function SignUpPage() {
  const navigate = useNavigate();
  const signup = useAuthStore((state) => state.signup);
  const { theme } = useSettingsStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const validateForm = () => {
    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
    } = {};
    
    if (!name) {
      newErrors.name = 'Name is required';
    } else if (name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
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
      const success = await signup(name, email, password);
      if (success) {
        toast.success('Account created successfully!', {
          description: 'Welcome to WU-CMS',
        });
        navigate('/');
      } else {
        toast.error('Sign up failed', {
          description: 'An account with this email already exists.',
        });
      }
    } catch (error) {
      toast.error('An error occurred', {
        description: 'Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
              <UserPlus className="w-20 h-20 text-white" />
            </div>
          </div>
          <div className={`text-center space-y-4 ${mounted ? 'animate-slide-in-up delay-200' : 'opacity-0'}`}>
            <h1 className="text-5xl font-bold mb-2">Join WU-CMS</h1>
            <p className="text-xl text-white/90">Start Your Journey</p>
            <p className="text-lg text-white/80">With Clinical Management System</p>
          </div>
          
          {/* Floating Icons */}
          <div className="absolute top-20 right-20 animate-float delay-300">
            <CheckCircle className="w-8 h-8 text-white/30" />
          </div>
          <div className="absolute bottom-32 left-32 animate-float delay-500">
            <Activity className="w-10 h-10 text-white/30" />
          </div>
          <div className="absolute top-1/2 left-20 animate-pulse-slow">
            <Shield className="w-12 h-12 text-white/20" />
          </div>
          <div className="absolute bottom-20 right-32 animate-float delay-400">
            <Sparkles className="w-8 h-8 text-white/30" />
          </div>

          {/* Features List */}
          <div className={`mt-12 space-y-4 w-full max-w-md ${mounted ? 'animate-slide-in-up delay-400' : 'opacity-0'}`}>
            <div className="flex items-center gap-3 text-white/90">
              <CheckCircle className="w-5 h-5 text-white animate-pulse-slow" />
              <span>Easy Account Setup</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <CheckCircle className="w-5 h-5 text-white animate-pulse-slow delay-200" />
              <span>Secure Data Management</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <CheckCircle className="w-5 h-5 text-white animate-pulse-slow delay-400" />
              <span>24/7 System Access</span>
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

      {/* Right Side - Sign Up Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-background overflow-y-auto min-h-screen">
        <div className={`w-full max-w-md ${mounted ? 'animate-slide-in-up lg:animate-slide-in-left' : 'opacity-0'}`}>
          {/* Mobile Logo with Enhanced Animation */}
          <div className="lg:hidden text-center mb-6 sm:mb-8 animate-slide-in-down">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-2xl animate-scale-in hover:scale-110 transition-transform">
                <UserPlus className="w-12 h-12 sm:w-14 sm:h-14 text-white animate-pulse-slow" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
              WU-CMS
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">Woldia University Clinical Management System</p>
            {/* Mobile Feature Pills */}
            <div className="flex flex-wrap justify-center gap-2 mt-4 animate-fade-in delay-300">
              <span className="px-3 py-1 text-xs bg-purple-500/10 text-purple-500 rounded-full">Easy Setup</span>
              <span className="px-3 py-1 text-xs bg-cyan-500/10 text-cyan-500 rounded-full">Secure</span>
              <span className="px-3 py-1 text-xs bg-blue-500/10 text-blue-500 rounded-full">24/7 Access</span>
            </div>
          </div>

          <Card className="shadow-2xl border-2 hover-lift animate-scale-in backdrop-blur-sm bg-card/95 lg:bg-card">
            <CardHeader className="space-y-1">
              <CardTitle className="text-3xl font-bold text-center bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
                Create Account
              </CardTitle>
              <CardDescription className="text-center text-base">
                Sign up to get started with WU-CMS
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-2 animate-fade-in">
                  <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                  <div className="relative group">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-purple-500 transition-colors z-10" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      className={`pl-11 text-base sm:text-sm transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                        errors.name ? 'border-destructive focus:ring-destructive' : ''
                      }`}
                      disabled={isLoading}
                      autoComplete="name"
                    />
                  </div>
                  {errors.name && (
                    <p className="text-sm text-destructive animate-slide-in-down">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-2 animate-fade-in delay-100">
                  <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                  <div className="relative group">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-purple-500 transition-colors z-10" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      className={`pl-11 text-base sm:text-sm transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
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

                <div className="space-y-2 animate-fade-in delay-200">
                  <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                  <div className="relative group">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-purple-500 transition-colors z-10" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) setErrors({ ...errors, password: undefined });
                      }}
                      className={`pl-11 text-base sm:text-sm transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                        errors.password ? 'border-destructive focus:ring-destructive' : ''
                      }`}
                      disabled={isLoading}
                      autoComplete="new-password"
                    />
                  </div>
                  {errors.password && (
                    <p className="text-sm text-destructive animate-slide-in-down">{errors.password}</p>
                  )}
                </div>

                <div className="space-y-2 animate-fade-in delay-300">
                  <Label htmlFor="confirmPassword" className="text-sm font-medium">Confirm Password</Label>
                  <div className="relative group">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-purple-500 transition-colors z-10" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: undefined });
                      }}
                      className={`pl-11 text-base sm:text-sm transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
                        errors.confirmPassword ? 'border-destructive focus:ring-destructive' : ''
                      }`}
                      disabled={isLoading}
                      autoComplete="new-password"
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-sm text-destructive animate-slide-in-down">{errors.confirmPassword}</p>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95 animate-fade-in delay-400 text-base sm:text-sm py-6 sm:py-2"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4 mr-2" />
                      Create Account
                    </>
                  )}
                </Button>
                <div className="text-sm text-center text-muted-foreground animate-fade-in delay-500">
                  Already have an account?{' '}
                  <Link 
                    to="/login" 
                    className="text-purple-500 hover:text-purple-600 hover:underline font-medium transition-colors"
                  >
                    Sign in
                  </Link>
                </div>
              </CardFooter>
            </form>
          </Card>

          <p className="text-xs text-center text-muted-foreground mt-6 animate-fade-in delay-500">
            By signing up, you agree to our{' '}
            <Link to="/terms" className="text-purple-500 hover:underline">Terms of Service</Link>
            {' '}and{' '}
            <Link to="/privacy" className="text-purple-500 hover:underline">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;


