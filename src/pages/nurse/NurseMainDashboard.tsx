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
  Users,
  Bed,
  Bell,
  Activity,
  Thermometer,
  Pill,
  UserPlus,
  UserMinus,
  ClipboardList,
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
  Shield,
  Stethoscope
} from 'lucide-react';
import woldiaLogo from '@/assets/images/woldia_university_logo.jpg';

// Import Nurse Components
import NurseOverview from './components/NurseOverview';
import PatientsList from './components/PatientsList';
import WardOccupancy from './components/WardOccupancy';
import AlertsNotifications from './components/AlertsNotifications';
import VitalsRecording from './components/VitalsRecording';
import MedicationAdministration from './components/MedicationAdministration';
import PatientAdmission from './components/PatientAdmission';
import { useNurseData } from './hooks/useNurseData';

type NavItem =
  | 'Dashboard'
  | 'My Patients'
  | 'Ward Management'
  | 'Alerts & Notifications'
  | 'Record Vitals'
  | 'Medication Administration'
  | 'Patient Admission'
  | 'Patient Discharge'
  | 'Care Notes'
  | 'Help & Support';

function NurseMainDashboard() {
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
    department: '',
    licenseNumber: '',
    shift: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const { theme, logoText, toggleTheme, setLogoText } = useSettingsStore();
  const logout = useAuthStore((s) => s.logout);
  const currentUser = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const navigate = useNavigate();
  const { dashboardData } = useNurseData();

  // Initialize profile data from current user
  useEffect(() => {
    if (currentUser) {
      setProfileData(prev => ({
        ...prev,
        firstName: currentUser.firstName || '',
        lastName: currentUser.lastName || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        department: currentUser.department || '',
        licenseNumber: currentUser.licenseNumber || '',
        shift: currentUser.shift || ''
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
      name: 'My Patients',
      icon: <Users className="w-4 h-4" />,
      description: 'Patients under your care'
    },
    {
      name: 'Ward Management',
      icon: <Bed className="w-4 h-4" />,
      description: 'Ward occupancy and bed management'
    },
    {
      name: 'Alerts & Notifications',
      icon: <Bell className="w-4 h-4" />,
      description: 'Critical alerts and notifications'
    },
    {
      name: 'Record Vitals',
      icon: <Thermometer className="w-4 h-4" />,
      description: 'Record patient vital signs'
    },
    {
      name: 'Medication Administration',
      icon: <Pill className="w-4 h-4" />,
      description: 'Administer medications'
    },
    {
      name: 'Patient Admission',
      icon: <UserPlus className="w-4 h-4" />,
      description: 'Admit new patients'
    },
    {
      name: 'Patient Discharge',
      icon: <UserMinus className="w-4 h-4" />,
      description: 'Process patient discharge'
    },
    {
      name: 'Care Notes',
      icon: <ClipboardList className="w-4 h-4" />,
      description: 'Nursing care documentation'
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
        department: profileData.department,
        licenseNumber: profileData.licenseNumber,
        shift: profileData.shift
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
        return <NurseOverview />;
      case 'My Patients':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">My Patients</h1>
                <p className="text-muted-foreground">Patients assigned to your care</p>
              </div>
            </div>
            <PatientsList patients={dashboardData.patients} detailed={true} showCondition={true} />
          </div>
        );
      case 'Ward Management':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Ward Management</h1>
                <p className="text-muted-foreground">Monitor ward occupancy and bed availability</p>
              </div>
            </div>
            <WardOccupancy wards={dashboardData.wards} />
          </div>
        );
      case 'Alerts & Notifications':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Alerts & Notifications</h1>
                <p className="text-muted-foreground">Critical alerts and urgent notifications</p>
              </div>
            </div>
            <AlertsNotifications alerts={dashboardData.alerts} />
          </div>
        );
      case 'Record Vitals':
        return <VitalsRecording />;
      case 'Medication Administration':
        return <MedicationAdministration />;
      case 'Patient Admission':
        return <PatientAdmission />;
      case 'Patient Discharge':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Patient Discharge</h1>
                <p className="text-muted-foreground">Process patient discharge procedures</p>
              </div>
            </div>
            <div className="text-center py-12">
              <UserMinus className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Patient Discharge</h3>
              <p className="text-muted-foreground mb-4">Process discharge and ensure proper handoff</p>
              <Button>
                <UserMinus className="w-4 h-4 mr-2" />
                Process Discharge
              </Button>
            </div>
          </div>
        );
      case 'Care Notes':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Care Notes</h1>
                <p className="text-muted-foreground">Document nursing care and observations</p>
              </div>
            </div>
            <div className="text-center py-12">
              <ClipboardList className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Nursing Care Notes</h3>
              <p className="text-muted-foreground mb-4">Document patient care activities and observations</p>
              <Button>
                <ClipboardList className="w-4 h-4 mr-2" />
                Add Care Note
              </Button>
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
              <p className="text-muted-foreground">Access nursing protocols, documentation, and support resources</p>
            </div>
          </div>
        );
      default:
        return <NurseOverview />;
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
              <p className="text-[10px] text-muted-foreground leading-tight">Nurse Portal<br />Patient Care Management</p>
            </div>
          </div>

          {/* Nurse Info Card */}
          <div className="mb-6 p-3 bg-sidebar-accent/50 rounded-lg">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                {currentUser?.profileImage ? (
                  <AvatarImage src={currentUser.profileImage} alt={currentUser.name || 'Nurse'} />
                ) : (
                  <AvatarFallback className="bg-green-100 text-green-700">
                    <Stethoscope className="w-5 h-5" />
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  Nurse {currentUser?.firstName} {currentUser?.lastName}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {currentUser?.department || 'General Ward'}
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
                <div className={`${activeNav === item.name ? 'text-sidebar-primary-foreground' : 'text-green-500'}`}>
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
                  placeholder="Search patients, rooms, medications..."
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
                          alt={currentUser.name || 'Nurse'}
                          className="w-full h-full object-cover rounded-full"
                        />
                      ) : (
                        <AvatarFallback className="bg-green-100 text-green-700 border-2 border-green-200">
                          <Stethoscope className="h-4 w-4" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <span className="text-sm font-medium hidden sm:inline text-foreground">
                      Nurse {currentUser?.firstName} {currentUser?.lastName}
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
            <Heart className="w-4 h-4 text-green-500" />
            <span>WU-CMS Nurse Portal - Caring for Patients</span>
          </div>
        </footer>
      </div>

      {/* Profile Settings Dialog */}
      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto bg-card border-border text-card-foreground">
          <DialogHeader>
            <DialogTitle className="text-foreground flex items-center gap-2">
              <UserCog className="w-5 h-5" />
              Nurse Profile Settings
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
                  <Label htmlFor="department" className="text-foreground flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    Department/Ward
                  </Label>
                  <Input
                    id="department"
                    value={profileData.department}
                    onChange={(e) => setProfileData(prev => ({ ...prev, department: e.target.value }))}
                    placeholder="e.g., ICU, General Ward"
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
                <Label htmlFor="shift" className="text-foreground">Shift Schedule</Label>
                <Input
                  id="shift"
                  value={profileData.shift}
                  onChange={(e) => setProfileData(prev => ({ ...prev, shift: e.target.value }))}
                  placeholder="e.g., Day Shift (7AM-7PM)"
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

export default NurseMainDashboard;