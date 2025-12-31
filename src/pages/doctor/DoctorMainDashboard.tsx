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
  Users,
  TestTube,
  Pill,
  FileText,
  Stethoscope,
  ClipboardList,
  Activity,
  Heart,
  User,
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
  Phone,
  MapPin,
  Shield
} from 'lucide-react';
import woldiaLogo from '@/assets/images/woldia_university_logo.jpg';

// Import Doctor Components
import DoctorOverview from './components/DoctorOverview';
import TodaysAppointments from './components/TodaysAppointments';
import PatientQueue from './components/PatientQueue';
import LabResults from './components/LabResults';
import PrescriptionHistory from './components/PrescriptionHistory';
import PatientHistory from './components/PatientHistory';
import { useDoctorData } from './hooks/useDoctorData';

type NavItem =
  | 'Dashboard'
  | 'Today\'s Appointments'
  | 'Patient Queue'
  | 'Lab Results'
  | 'Prescriptions'
  | 'Patient History'
  | 'My Patients'
  | 'Clinical Notes'
  | 'Help & Support';

function DoctorMainDashboard() {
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
    specialization: '',
    licenseNumber: '',
    department: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const { theme, logoText, toggleTheme, setLogoText } = useSettingsStore();
  const logout = useAuthStore((s) => s.logout);
  const currentUser = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const navigate = useNavigate();
  const { dashboardData } = useDoctorData();

  // Initialize profile data from current user
  useEffect(() => {
    if (currentUser) {
      setProfileData(prev => ({
        ...prev,
        firstName: currentUser.firstName || '',
        lastName: currentUser.lastName || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        specialization: currentUser.specialization || '',
        licenseNumber: currentUser.licenseNumber || '',
        department: currentUser.department || ''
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
      description: 'Overview and quick stats'
    },
    {
      name: 'Today\'s Appointments',
      icon: <Calendar className="w-4 h-4" />,
      description: 'Today\'s scheduled patients'
    },
    {
      name: 'Patient Queue',
      icon: <Users className="w-4 h-4" />,
      description: 'Waiting patients management'
    },
    {
      name: 'Lab Results',
      icon: <TestTube className="w-4 h-4" />,
      description: 'Laboratory test results'
    },
    {
      name: 'Prescriptions',
      icon: <Pill className="w-4 h-4" />,
      description: 'Medication management'
    },
    {
      name: 'Patient History',
      icon: <FileText className="w-4 h-4" />,
      description: 'Medical records access'
    },
    {
      name: 'My Patients',
      icon: <Stethoscope className="w-4 h-4" />,
      description: 'Assigned patient list'
    },
    {
      name: 'Clinical Notes',
      icon: <ClipboardList className="w-4 h-4" />,
      description: 'Clinical documentation'
    },
    { 
      name: 'Help & Support', 
      icon: <MessageCircleQuestion className="w-4 h-4" />,
      description: 'Help and documentation'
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
        specialization: profileData.specialization,
        licenseNumber: profileData.licenseNumber,
        department: profileData.department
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
        return <DoctorOverview />;
      case 'Today\'s Appointments':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Today's Appointments</h1>
                <p className="text-muted-foreground">Manage your scheduled appointments for today</p>
              </div>
            </div>
            <TodaysAppointments appointments={dashboardData.appointments} detailed={true} />
          </div>
        );
      case 'Patient Queue':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Patient Queue</h1>
                <p className="text-muted-foreground">Current patients waiting and their priority status</p>
              </div>
            </div>
            <PatientQueue queue={dashboardData.patientQueue} detailed={true} />
          </div>
        );
      case 'Lab Results':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Laboratory Results</h1>
                <p className="text-muted-foreground">Review and manage lab test results</p>
              </div>
            </div>
            <LabResults results={dashboardData.labResults} detailed={true} />
          </div>
        );
      case 'Prescriptions':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Prescription Management</h1>
                <p className="text-muted-foreground">View and manage patient prescriptions</p>
              </div>
            </div>
            <PrescriptionHistory prescriptions={dashboardData.prescriptions} detailed={true} />
          </div>
        );
      case 'Patient History':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Patient History</h1>
                <p className="text-muted-foreground">Access comprehensive patient medical records</p>
              </div>
            </div>
            <PatientHistory />
          </div>
        );
      case 'My Patients':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">My Patients</h1>
                <p className="text-muted-foreground">Patients assigned to your care</p>
              </div>
            </div>
            <div className="text-center py-12">
              <Stethoscope className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">My Patients</h3>
              <p className="text-muted-foreground">View and manage patients assigned to your care</p>
            </div>
          </div>
        );
      case 'Clinical Notes':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Clinical Notes</h1>
                <p className="text-muted-foreground">Create and manage clinical documentation</p>
              </div>
            </div>
            <div className="text-center py-12">
              <ClipboardList className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Clinical Notes</h3>
              <p className="text-muted-foreground">Document patient encounters and clinical observations</p>
            </div>
          </div>
        );
      case 'Help & Support':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Help & Support</h1>
                <p className="text-muted-foreground">Documentation and support resources</p>
              </div>
            </div>
            <div className="text-center py-12">
              <MessageCircleQuestion className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Help & Support</h3>
              <p className="text-muted-foreground">Access documentation, tutorials, and support resources</p>
            </div>
          </div>
        );
      default:
        return <DoctorDashboard />;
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
              <p className="text-[10px] text-muted-foreground leading-tight">Doctor Portal<br />Clinical Management</p>
            </div>
          </div>

          {/* Doctor Info Card */}
          <div className="mb-6 p-3 bg-sidebar-accent/50 rounded-lg">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                {currentUser?.profileImage ? (
                  <AvatarImage src={currentUser.profileImage} alt={currentUser.name || 'Doctor'} />
                ) : (
                  <AvatarFallback className="bg-blue-100 text-blue-700">
                    <Stethoscope className="w-5 h-5" />
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  Dr. {currentUser?.firstName} {currentUser?.lastName}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {currentUser?.department || 'General Medicine'}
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
                  placeholder="Search patients, appointments, records..."
                  className="w-full pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-ring"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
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
                          alt={currentUser.name || 'Doctor'}
                          className="w-full h-full object-cover rounded-full"
                        />
                      ) : (
                        <AvatarFallback className="bg-blue-100 text-blue-700 border-2 border-blue-200">
                          <Stethoscope className="h-4 w-4" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <span className="text-sm font-medium hidden sm:inline text-foreground">
                      Dr. {currentUser?.firstName} {currentUser?.lastName}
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
            <Heart className="w-4 h-4 text-red-500" />
            <span>WU-CMS Doctor Portal - Caring for Patients</span>
          </div>
        </footer>
      </div>

      {/* Profile Settings Dialog */}
      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto bg-card border-border text-card-foreground">
          <DialogHeader>
            <DialogTitle className="text-foreground flex items-center gap-2">
              <UserCog className="w-5 h-5" />
              Doctor Profile Settings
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
            </div>

            {/* Professional Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Stethoscope className="w-4 h-4" />
                Professional Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="specialization" className="text-foreground">Specialization</Label>
                  <Input
                    id="specialization"
                    value={profileData.specialization}
                    onChange={(e) => setProfileData(prev => ({ ...prev, specialization: e.target.value }))}
                    placeholder="e.g., Cardiology, Internal Medicine"
                    className="bg-input border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber" className="text-foreground flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    License Number
                  </Label>
                  <Input
                    id="licenseNumber"
                    value={profileData.licenseNumber}
                    onChange={(e) => setProfileData(prev => ({ ...prev, licenseNumber: e.target.value }))}
                    className="bg-input border-border text-foreground"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="department" className="text-foreground flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Department
                </Label>
                <Input
                  id="department"
                  value={profileData.department}
                  onChange={(e) => setProfileData(prev => ({ ...prev, department: e.target.value }))}
                  placeholder="e.g., Internal Medicine, Emergency"
                  className="bg-input border-border text-foreground"
                />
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

export default DoctorMainDashboard;