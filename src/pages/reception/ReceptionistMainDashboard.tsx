import React, { useState } from 'react';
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
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuthStore } from '@/store/useAuthStore';
import { useSettingsStore } from '@/store/settings-store';
import { useNavigate } from 'react-router-dom';
import woldiaLogo from '@/assets/images/woldia_university_logo.jpg';
import {
  LayoutDashboard,
  UserPlus,
  Calendar,
  Search,
  Users,
  Shield,
  FileText,
  Clock,
  Settings as SettingsIcon,
  User,
  ChevronDown,
  Moon,
  Sun,
  Menu,
  X,
  Bell,
  MessageCircleQuestion,
  LogOut,
  Armchair,
  DollarSign
} from 'lucide-react';

// Import components
import ReceptionistOverview from './components/ReceptionistOverview';
import PatientRegistration from './components/PatientRegistration';
import AppointmentBooking from './components/AppointmentBooking';
import PatientSearch from './components/PatientSearch';
import TodayAppointments from './components/TodayAppointments';
import PatientCheckIn from './components/PatientCheckIn';
import InsuranceVerification from './components/InsuranceVerification';
import { useReceptionData } from './hooks/useReceptionData';

type NavItem = 
  | 'Dashboard'
  | 'Patient Registration'
  | 'Appointment Booking'
  | 'Patient Search'
  | 'Today\'s Appointments'
  | 'Check-In/Check-Out'
  | 'Insurance Verification'
  | 'Waiting Room'
  | 'Payment Processing'
  | 'Reports'
  | 'Help & Support';

const ReceptionistMainDashboard: React.FC = () => {
  const [activeNav, setActiveNav] = useState<NavItem>('Dashboard');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tempLogoText, setTempLogoText] = useState('WU-CMS');

  const currentUser = useAuthStore((s) => s.user);
  const { theme, logoText, toggleTheme, setLogoText } = useSettingsStore();
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const { dashboardData } = useReceptionData();

  const sidebarNav: {
    name: NavItem;
    icon: React.ReactNode;
    description?: string;
  }[] = [
    { 
      name: 'Dashboard', 
      icon: <LayoutDashboard className="w-4 h-4" />,
      description: 'Front desk overview'
    },
    { 
      name: 'Patient Registration', 
      icon: <UserPlus className="w-4 h-4" />,
      description: 'New patient intake'
    },
    { 
      name: 'Appointment Booking', 
      icon: <Calendar className="w-4 h-4" />,
      description: 'Schedule visits'
    },
    { 
      name: 'Patient Search', 
      icon: <Search className="w-4 h-4" />,
      description: 'Find patient info'
    },
    { 
      name: 'Today\'s Appointments', 
      icon: <Clock className="w-4 h-4" />,
      description: 'Daily schedule'
    },
    { 
      name: 'Check-In/Check-Out', 
      icon: <Users className="w-4 h-4" />,
      description: 'Patient arrivals'
    },
    { 
      name: 'Insurance Verification', 
      icon: <Shield className="w-4 h-4" />,
      description: 'Verify benefits'
    },
    { 
      name: 'Waiting Room', 
      icon: <Armchair className="w-4 h-4" />,
      description: 'Queue management'
    },
    { 
      name: 'Payment Processing', 
      icon: <DollarSign className="w-4 h-4" />,
      description: 'Collect payments'
    },
    { 
      name: 'Reports', 
      icon: <FileText className="w-4 h-4" />,
      description: 'Front desk reports'
    },
    { 
      name: 'Help & Support', 
      icon: <MessageCircleQuestion className="w-4 h-4" />,
      description: 'Reception help'
    }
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

  const handleNavClick = (item: NavItem) => {
    setActiveNav(item);
    setMobileMenuOpen(false);
  };

  const renderContent = () => {
    switch (activeNav) {
      case 'Dashboard':
        return <ReceptionistOverview />;
      case 'Patient Registration':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Patient Registration</h1>
              <p className="text-muted-foreground">Register new patients in the system</p>
            </div>
            <PatientRegistration />
          </div>
        );
      case 'Appointment Booking':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Appointment Booking</h1>
              <p className="text-muted-foreground">Schedule new appointments for patients</p>
            </div>
            <AppointmentBooking />
          </div>
        );
      case 'Patient Search':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Patient Search</h1>
              <p className="text-muted-foreground">Find and manage patient records</p>
            </div>
            <PatientSearch />
          </div>
        );
      case 'Today\'s Appointments':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Today's Appointments</h1>
              <p className="text-muted-foreground">Manage today's appointment schedule</p>
            </div>
            <TodayAppointments appointments={dashboardData.appointments} />
          </div>
        );
      case 'Check-In/Check-Out':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Patient Check-In/Check-Out</h1>
              <p className="text-muted-foreground">Manage patient flow and waiting room</p>
            </div>
            <PatientCheckIn checkInOuts={dashboardData.checkInOuts} />
          </div>
        );
      case 'Insurance Verification':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Insurance Verification</h1>
              <p className="text-muted-foreground">Verify patient insurance coverage and collect copays</p>
            </div>
            <InsuranceVerification appointments={dashboardData.appointments.filter(a => !a.insuranceVerified)} />
          </div>
        );
      case 'Waiting Room':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Waiting Room Management</h1>
              <p className="text-muted-foreground">Monitor waiting area and patient queue</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <Armchair className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Waiting Room Monitor</p>
              <p>Real-time waiting room status, queue management, and patient notifications.</p>
            </div>
          </div>
        );
      case 'Payment Processing':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Payment Processing</h1>
              <p className="text-muted-foreground">Handle patient payments, copays, and billing</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <DollarSign className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Payment System</p>
              <p>Process copays, collect payments, and manage billing transactions.</p>
            </div>
          </div>
        );
      case 'Reports':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Reception Reports</h1>
              <p className="text-muted-foreground">View reception desk performance and statistics</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Reports Module</p>
              <p>Daily, weekly, and monthly reception reports will be available here.</p>
            </div>
          </div>
        );
      case 'Help & Support':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Help & Support</h1>
              <p className="text-muted-foreground">Get help with reception desk operations</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <MessageCircleQuestion className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Help & Support</p>
              <p>Documentation, tutorials, and support resources for reception staff.</p>
            </div>
          </div>
        );
      default:
        return <ReceptionistOverview />;
    }
  };

  const headerHeight = '64px';
  const footerHeight = '48px';

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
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
              <p className="text-[10px] text-muted-foreground leading-tight">Front Desk<br />Reception System</p>
            </div>
          </div>

          <nav className="space-y-1 flex-1">
            {sidebarNav.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeNav === item.name
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/30'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:translate-x-1'
                }`}
              >
                {item.icon}
                <div className="text-left">
                  <div>{item.name}</div>
                  {item.description && (
                    <div className="text-xs opacity-75">{item.description}</div>
                  )}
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
        {/* Header */}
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
                  placeholder="Search patients, appointments, insurance..."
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
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                  3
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
                          alt={currentUser.name || 'User'}
                          className="w-full h-full object-cover rounded-full"
                        />
                      ) : (
                        <AvatarFallback className="bg-green-100 text-green-700 border-2 border-green-200">
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <span className="text-sm font-medium hidden sm:inline text-foreground">
                      {currentUser?.firstName && currentUser?.lastName 
                        ? `${currentUser.firstName} ${currentUser.lastName}`
                        : currentUser?.name || 'Receptionist'}
                    </span>
                    <ChevronDown className="w-4 h-4 hidden sm:inline text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-popover border-border text-popover-foreground">
                  <DropdownMenuItem onClick={() => navigate('/profile')} className="hover:bg-accent hover:text-accent-foreground">
                    <User className="w-4 h-4 mr-2" />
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
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main Content */}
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
          © 2024 Woldia University Clinical Management System - Front Desk Reception
        </footer>
      </div>

      {/* Settings Dialog */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="sm:max-w-md bg-card border-border text-card-foreground">
          <DialogHeader>
            <DialogTitle className="text-foreground">Settings</DialogTitle>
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
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setSettingsOpen(false)} className="bg-secondary text-secondary-foreground border-border hover:bg-secondary/80">
              Cancel
            </Button>
            <Button onClick={handleSaveSettings} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ReceptionistMainDashboard;