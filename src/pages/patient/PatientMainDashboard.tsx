import React, { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useSettingsStore } from '@/store/settings-store';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Pill,
  User,
  Heart,
  Phone,
  MessageCircle,
  Download,
  Bell,
  ChevronDown,
  Moon,
  Sun,
  Settings as SettingsIcon,
  Menu,
  X,
  Search,
  MessageCircleQuestion,
  UserCog,
  Lock,
  Mail,
  MapPin,
  Shield,
  Activity,
  Clock,
  AlertCircle
} from 'lucide-react';
import woldiaLogo from '@/assets/images/woldia_university_logo.jpg';

// Import Patient Components
import PatientOverview from './components/PatientOverview';
import MyAppointments from './components/MyAppointments';
import MedicalHistory from './components/MedicalHistory';
import MyPrescriptions from './components/MyPrescriptions';
import LabResults from './components/LabResults';
import { usePatientData } from './hooks/usePatientData';

type NavItem =
  | 'Dashboard'
  | 'My Appointments'
  | 'Medical History'
  | 'Lab Results'
  | 'My Prescriptions'
  | 'Health Records'
  | 'Messages'
  | 'Emergency Contact'
  | 'Help & Support';

function PatientMainDashboard() {
  const [activeNav, setActiveNav] = useState<NavItem>('Dashboard');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tempLogoText, setTempLogoText] = useState('WU-CMS');
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const { theme, logoText, toggleTheme, setLogoText } = useSettingsStore();
  const logout = useAuthStore((s) => s.logout);
  const currentUser = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const navigate = useNavigate();
  const { dashboardData } = usePatientData();

  // Initialize profile data from current user
  useEffect(() => {
    if (currentUser) {
      setProfileData(prev => ({
        ...prev,
        firstName: currentUser.firstName || '',
        lastName: currentUser.lastName || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        address: currentUser.address || '',
        emergencyContactName: currentUser.emergencyContact?.name || '',
        emergencyContactPhone: currentUser.emergencyContact?.phone || ''
      }));
    }
  }, [currentUser]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const sidebarNav: {
    name: NavItem;
    icon: React.ReactNode;
    description: string;
  }[] = [
    { 
      name: 'Dashboard', 
      icon: <LayoutDashboard className="w-4 h-4" />,
      description: 'Health overview and summary'
    },
    {
      name: 'My Appointments',
      icon: <Calendar className="w-4 h-4" />,
      description: 'View and manage appointments'
    },
    {
      name: 'Medical History',
      icon: <FileText className="w-4 h-4" />,
      description: 'Past visits and diagnoses'
    },
    {
      name: 'Lab Results',
      icon: <Activity className="w-4 h-4" />,
      description: 'Test results and reports'
    },
    {
      name: 'My Prescriptions',
      icon: <Pill className="w-4 h-4" />,
      description: 'Current and past medications'
    },
    {
      name: 'Health Records',
      icon: <Heart className="w-4 h-4" />,
      description: 'Personal health information'
    },
    {
      name: 'Messages',
      icon: <MessageCircle className="w-4 h-4" />,
      description: 'Communication with doctors'
    },
    {
      name: 'Emergency Contact',
      icon: <Phone className="w-4 h-4" />,
      description: 'Emergency contact information'
    },
    { 
      name: 'Help & Support', 
      icon: <MessageCircleQuestion className="w-4 h-4" />,
      description: 'Patient help and support'
    },
  ];

  const handleSettingsOpen = () => {
    setTempLogoText(logoText);
    setSettingsOpen(true);
  };

  const handleSaveSettings = () => {
    if (tempLogoText.trim()) {
      setLogoText(tempLogoText.trim());
    }
    setSettingsOpen(false);
  };

  const handleProfileOpen = () => {
    setProfileOpen(true);
  };

  const handleSaveProfile = async () => {
    try {
      const updateData = {
        name: `${profileData.firstName} ${profileData.lastName}`.trim(),
        email: profileData.email,
        phone: profileData.phone,
        address: profileData.address,
        emergencyContact: {
          name: profileData.emergencyContactName,
          phone: profileData.emergencyContactPhone
        }
      };

      const success = await updateProfile(updateData);
      if (success) {
        setProfileOpen(false);
        // Reset password fields
        setProfileData(prev => ({
          ...prev,
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        }));
      }
    } catch (error) {
      console.error('Profile update failed:', error);
    }
  };

  const handleNavClick = (item: NavItem) => {
    setActiveNav(item);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!logoText) {
      setLogoText("WU-CMS");
    }
  }, [logoText, setLogoText]);

  // Define CSS variables for header and footer heights
  const headerHeight = '64px';
  const footerHeight = '48px';

  const renderContent = () => {
    switch (activeNav) {
      case 'Dashboard':
        return <PatientOverview />;
      case 'My Appointments':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">My Appointments</h1>
                <p className="text-muted-foreground">View and manage your medical appointments</p>
              </div>
              <Button>
                <Calendar className="w-4 h-4 mr-2" />
                Request Appointment
              </Button>
            </div>
            <MyAppointments appointments={dashboardData.appointments} />
          </div>
        );
      case 'Medical History':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Medical History</h1>
                <p className="text-muted-foreground">Your complete medical history and past visits</p>
              </div>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download Records
              </Button>
            </div>
            <MedicalHistory history={dashboardData.medicalHistory} />
          </div>
        );
      case 'Lab Results':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Lab Results</h1>
                <p className="text-muted-foreground">Your laboratory test results and reports</p>
              </div>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download Results
              </Button>
            </div>
            <LabResults results={dashboardData.labResults} />
          </div>
        );
      case 'My Prescriptions':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">My Prescriptions</h1>
                <p className="text-muted-foreground">Current and past prescription medications</p>
              </div>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download Prescriptions
              </Button>
            </div>
            <MyPrescriptions prescriptions={dashboardData.prescriptions} />
          </div>
        );
      case 'Health Records':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Health Records</h1>
                <p className="text-muted-foreground">Personal health information and documents</p>
              </div>
            </div>
            <div className="text-center py-12">
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Health Records</h3>
              <p className="text-muted-foreground mb-4">Access your personal health information, allergies, and medical documents</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto">
                <Button variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  View Records
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download All
                </Button>
              </div>
            </div>
          </div>
        );
      case 'Messages':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Messages</h1>
                <p className="text-muted-foreground">Communication with your healthcare providers</p>
              </div>
              <Button>
                <MessageCircle className="w-4 h-4 mr-2" />
                New Message
              </Button>
            </div>
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Messages</h3>
              <p className="text-muted-foreground mb-4">Secure messaging with your doctors and healthcare team</p>
              <Button>
                <MessageCircle className="w-4 h-4 mr-2" />
                Start Conversation
              </Button>
            </div>
          </div>
        );
      case 'Emergency Contact':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Emergency Contact</h1>
                <p className="text-muted-foreground">Emergency contact information and procedures</p>
              </div>
            </div>
            <div className="text-center py-12">
              <Phone className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Emergency Contact</h3>
              <p className="text-muted-foreground mb-4">In case of emergency, contact:</p>
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 max-w-md mx-auto">
                <div className="text-center space-y-2">
                  <p className="font-semibold text-red-700 dark:text-red-300">Hospital Emergency</p>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">911</p>
                  <p className="text-sm text-red-600 dark:text-red-400">24/7 Emergency Services</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Help & Support':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Help & Support</h1>
                <p className="text-muted-foreground">Patient support and system help</p>
              </div>
            </div>
            <div className="text-center py-12">
              <MessageCircleQuestion className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Help & Support</h3>
              <p className="text-muted-foreground">Access patient guides, FAQs, and support resources</p>
            </div>
          </div>
        );
      default:
        return <PatientOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Fixed to the left */}
      <aside className={`
          fixed inset-y-0 left-0 z-50
          w-64 bg-sidebar border-r border-sidebar-border
          transform transition-transform duration-300 ease-in-out
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col
          text-sidebar-foreground
          overflow-y-auto
        `}>
        <div className="p-6 flex flex-col flex-1">
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden absolute top-4 right-4 p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-8">
            <img
              src={woldiaLogo}
              alt="WU-CMS Logo"
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="text-lg font-bold text-sidebar-foreground">{logoText}</h1>
              <p className="text-[10px] text-muted-foreground leading-tight">Patient Portal<br />Health Management</p>
            </div>
          </div>

          {/* Patient Info Card */}
          <div className="mb-6 p-3 bg-sidebar-accent/50 rounded-lg">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                {currentUser?.profileImage ? (
                  <AvatarImage src={currentUser.profileImage} alt={currentUser.name || 'Patient'} />
                ) : (
                  <AvatarFallback className="bg-blue-100 text-blue-700">
                    <User className="w-5 h-5" />
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {currentUser?.firstName} {currentUser?.lastName}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  Patient ID: {currentUser?.patientId || 'PAT-2024-001'}
                </p>
              </div>
            </div>
          </div>

          <nav className="space-y-1 flex-1">
            {sidebarNav.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all group ${
                  activeNav === item.name
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/30'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:translate-x-1'
                }`}
              >
                <div className={`${activeNav === item.name ? 'text-sidebar-primary-foreground' : 'text-blue-500'}`}>
                  {item.icon}
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-xs text-muted-foreground group-hover:text-sidebar-accent-foreground">
                    {item.description}
                  </div>
                </div>
              </button>
            ))}
          </nav>

          <div className="lg:hidden pt-4 border-t border-sidebar-border mt-4">
            <Button
              variant="outline"
              onClick={toggleTheme}
              className="w-full justify-start bg-sidebar-accent text-sidebar-accent-foreground border-sidebar-border hover:bg-sidebar-primary"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-4 h-4 mr-2" />
                  Dark Mode
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 mr-2" />
                  Light Mode
                </>
              )}
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:ml-64 relative z-0">
        <header
          className="fixed top-0 left-0 right-0 z-30
                     bg-background border-b border-border
                     px-3 sm:px-4 lg:px-8 py-3 sm:py-4
                     lg:left-64
                     text-foreground"
          style={{ height: headerHeight }}
        >
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <Menu className="w-5 h-5" />
            </Button>

            <div className="lg:hidden flex items-center gap-2 min-w-0">
              <img
                src={woldiaLogo}
                alt="WU-CMS"
                className="w-8 h-8 object-contain"
              />
              <span className="text-sm font-bold text-foreground truncate">{logoText}</span>
            </div>

            <div className="flex-1 max-w-xl mx-4 hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search appointments, prescriptions, results..."
                  className="w-full pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-ring"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="relative text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full text-xs flex items-center justify-center text-white">
                  {dashboardData?.notifications || 2}
                </span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="hidden lg:flex w-9 h-9 p-0 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 px-2 sm:px-3 text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                    <Avatar className="w-7 h-7 sm:w-8 sm:h-8">
                      {currentUser?.profileImage ? (
                        <AvatarImage
                          src={currentUser.profileImage}
                          alt={currentUser.name || 'Patient'}
                          className="w-full h-full object-cover rounded-full"
                        />
                      ) : (
                        <AvatarFallback className="bg-blue-100 text-blue-700 border-2 border-blue-200">
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <span className="text-sm font-medium hidden sm:inline text-foreground">
                      {currentUser?.firstName} {currentUser?.lastName}
                    </span>
                    <ChevronDown className="w-4 h-4 hidden sm:inline text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-popover border-border text-popover-foreground">
                  <DropdownMenuItem onClick={handleProfileOpen} className="hover:bg-accent hover:text-accent-foreground">
                    <UserCog className="w-4 h-4 mr-2" />
                    Profile & Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleSettingsOpen} className="hover:bg-accent hover:text-accent-foreground">
                    <SettingsIcon className="w-4 h-4 mr-2" />
                    App Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem
                    onClick={() => {
                      logout();
                      navigate('/login');
                    }}
                    className="hover:bg-accent hover:text-accent-foreground"
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <main
          className="flex-1 overflow-y-auto bg-background text-foreground"
          style={{ paddingTop: headerHeight, paddingBottom: footerHeight }}
        >
          <div className="p-4 sm:p-6 lg:p-8">
            {renderContent()}
          </div>
        </main>

        {/* Footer */}
        <footer
          className="fixed bottom-0 left-0 right-0 z-20
                     bg-background border-t border-border
                     lg:left-64
                     flex items-center justify-center p-3 text-sm text-muted-foreground"
          style={{ height: footerHeight }}
        >
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-blue-500" />
            <span>WU-CMS Patient Portal - Your Health, Your Control</span>
          </div>
        </footer>
      </div>

      {/* Profile Settings Dialog */}
      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto bg-card border-border text-card-foreground">
          <DialogHeader>
            <DialogTitle className="text-foreground flex items-center gap-2">
              <UserCog className="w-5 h-5" />
              Patient Profile Settings
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Update your personal information and account settings
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <User className="w-4 h-4" />
                Personal Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-foreground">First Name</Label>
                  <Input
                    id="firstName"
                    value={profileData.firstName}
                    onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
                    className="bg-input border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-foreground">Last Name</Label>
                  <Input
                    id="lastName"
                    value={profileData.lastName}
                    onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
                    className="bg-input border-border text-foreground"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                    className="bg-input border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                    className="bg-input border-border text-foreground"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address" className="text-foreground flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Address
                </Label>
                <Input
                  id="address"
                  value={profileData.address}
                  onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                  className="bg-input border-border text-foreground"
                />
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Emergency Contact
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="emergencyContactName" className="text-foreground">Contact Name</Label>
                  <Input
                    id="emergencyContactName"
                    value={profileData.emergencyContactName}
                    onChange={(e) => setProfileData(prev => ({ ...prev, emergencyContactName: e.target.value }))}
                    className="bg-input border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContactPhone" className="text-foreground">Contact Phone</Label>
                  <Input
                    id="emergencyContactPhone"
                    value={profileData.emergencyContactPhone}
                    onChange={(e) => setProfileData(prev => ({ ...prev, emergencyContactPhone: e.target.value }))}
                    className="bg-input border-border text-foreground"
                  />
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Security Settings
              </h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword" className="text-foreground">Current Password</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={profileData.currentPassword}
                    onChange={(e) => setProfileData(prev => ({ ...prev, currentPassword: e.target.value }))}
                    placeholder="Enter current password"
                    className="bg-input border-border text-foreground"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="newPassword" className="text-foreground">New Password</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={profileData.newPassword}
                      onChange={(e) => setProfileData(prev => ({ ...prev, newPassword: e.target.value }))}
                      placeholder="Enter new password"
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-foreground">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={profileData.confirmPassword}
                      onChange={(e) => setProfileData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      placeholder="Confirm new password"
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setProfileOpen(false)} className="bg-secondary text-secondary-foreground border-border hover:bg-secondary/80">
              Cancel
            </Button>
            <Button onClick={handleSaveProfile} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* App Settings Dialog */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="sm:max-w-md bg-card border-border text-card-foreground">
          <DialogHeader>
            <DialogTitle className="text-foreground">App Settings</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Customize your application appearance
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="logo" className="text-foreground">Logo Text</Label>
              <Input
                id="logo"
                value={tempLogoText}
                onChange={(e) => setTempLogoText(e.target.value)}
                placeholder="Enter logo text (e.g., WU-CMS)"
                className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-ring"
              />
              <p className="text-xs text-muted-foreground">
                Default: WU-CMS (Woldia University Clinical Management System)
              </p>
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">Theme</Label>
              <div className="flex items-center gap-2">
                <Button
                  variant={theme === 'light' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => theme === 'dark' && toggleTheme()}
                  className={`flex-1 ${theme === 'light' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-secondary text-secondary-foreground border-border hover:bg-secondary/80'}`}
                >
                  <Sun className="w-4 h-4 mr-2" />
                  Light
                </Button>
                <Button
                  variant={theme === 'dark' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => theme === 'light' && toggleTheme()}
                  className={`flex-1 ${theme === 'dark' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-secondary text-secondary-foreground border-border hover:bg-secondary/80'}`}
                >
                  <Moon className="w-4 h-4 mr-2" />
                  Dark
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSettingsOpen(false)} className="bg-secondary text-secondary-foreground border-border hover:bg-secondary/80">
              Cancel
            </Button>
            <Button onClick={handleSaveSettings} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default PatientMainDashboard;