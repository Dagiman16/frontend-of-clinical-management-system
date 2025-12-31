import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import Dashboard from './Dashboard';
import SuperAdminDashboard from '../systemadmin/SuperAdminDashboard';
import HospitalAdminMainDashboard from '../hospital-admin/HospitalAdminMainDashboard';
import DoctorMainDashboard from '../doctor/DoctorMainDashboard';
import NurseMainDashboard from '../nurse/NurseMainDashboard';
import ReceptionistMainDashboard from '../reception/ReceptionistMainDashboard';
import PharmacyMainDashboard from '../pharmacy/PharmacyMainDashboard';
import LabMainDashboard from '../laboratory/LabMainDashboard';
import BillingMainDashboard from '../finance/BillingMainDashboard';
import PatientMainDashboard from '../patient/PatientMainDashboard';
import {
  LayoutDashboard,
  UserCog,
  User,
  ChevronDown,
  Moon,
  Sun,
  Settings as SettingsIcon,
  Menu,
  X,
  Building2,
  Database,
  FileText,
  Activity,
  BarChart3,
  Zap,
  HardDrive,
  Settings,
  Search,
  ShieldCheck,
  MessageCircleQuestion,
} from 'lucide-react';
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
import woldiaLogo from '@/assets/images/woldia_university_logo.jpg';
// Import Super Admin page components
import HospitalManagementPage from '../systemadmin/components/HospitalManagementPage';
import UserRoleManagementPage from '../systemadmin/components/UserRoleManagementPage';
import SystemConfigurationPage from '../systemadmin/components/SystemConfigurationPage';
import {
  SecurityAccessControlPage,
  DatabaseManagementPage,
  AuditLogsPage,
  SystemMonitoringPage,
  PlatformAnalyticsPage,
  IntegrationSettingsPage,
  BackupRecoveryPage,
} from '../systemadmin/components/PlaceholderPages';
import HelpSupportPage from './HelpSupportPage';
import Footer from './Footer';
import React from 'react';

type NavItem =
  | 'Dashboard'
  | 'Hospital Management'
  | 'User & Role Management'
  | 'System Configuration'
  | 'Security & Access Control'
  | 'Database Management'
  | 'Audit Logs'
  | 'System Monitoring'
  | 'Platform Analytics'
  | 'Integration Settings'
  | 'Backup & Recovery'
  | 'Help & Support';

function HomePage() {
  const currentUser = useAuthStore((s) => s.user);
  
  // Debug logging for role routing
  console.log('HomePage - Current user:', currentUser);
  console.log('HomePage - Current user role:', currentUser?.role);
  
  // Route users to their specific dashboards based on role
  if (currentUser?.role === 'Doctor' || currentUser?.role === 'doctor') {
    console.log('Routing to DoctorMainDashboard');
    return <DoctorMainDashboard />;
  }

  if (currentUser?.role === 'Nurse' || currentUser?.role === 'nurse') {
    console.log('Routing to NurseMainDashboard');
    return <NurseMainDashboard />;
  }

  if (currentUser?.role === 'Receptionist' || currentUser?.role === 'receptionist') {
    console.log('Routing to ReceptionistMainDashboard');
    return <ReceptionistMainDashboard />;
  }

  if (currentUser?.role === 'Lab Technician' || currentUser?.role === 'lab_technician') {
    console.log('Routing to LabMainDashboard');
    return <LabMainDashboard />;
  }

  if (currentUser?.role === 'Pharmacist' || currentUser?.role === 'pharmacist') {
    console.log('Routing to PharmacyMainDashboard');
    return <PharmacyMainDashboard />;
  }

  if (currentUser?.role === 'Hospital Admin' || currentUser?.role === 'hospital_admin') {
    console.log('Routing to HospitalAdminMainDashboard');
    return <HospitalAdminMainDashboard />;
  }

  if (currentUser?.role === 'Accountant' || currentUser?.role === 'accountant' || 
      currentUser?.role === 'Billing Officer' || currentUser?.role === 'billing_officer') {
    console.log('Routing to BillingMainDashboard');
    return <BillingMainDashboard />;
  }

  if (currentUser?.role === 'Patient' || currentUser?.role === 'patient') {
    console.log('Routing to PatientMainDashboard');
    return <PatientMainDashboard />;
  }

  console.log('Routing to default HomePage/SystemAdmin dashboard for role:', currentUser?.role);

  const [activeNav, setActiveNav] = useState<NavItem>('Dashboard');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tempLogoText, setTempLogoText] = useState('WU-CMS');

  const { theme, logoText, toggleTheme, setLogoText } = useSettingsStore();
  const logout = useAuthStore((s) => s.logout);
  const token = useAuthStore((s) => s.token);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const navigate = useNavigate();
  const isAdmin = (currentUser?.role === 'Admin');

  // Check authentication on mount
  useEffect(() => {
    console.log('HomePage - Auth state:', { isAuthenticated, token, user: currentUser });
    
    // Give a small delay to allow auth store to initialize
    const checkAuth = () => {
      if (!isAuthenticated || !token) {
        console.log('Not authenticated, redirecting to login');
        navigate('/login', { replace: true });
        return;
      }
      
      // Don't refresh user for mock tokens to avoid API issues
      console.log('User is authenticated, staying on dashboard');
    };

    // Small delay to ensure auth store has initialized
    const timeoutId = setTimeout(checkAuth, 100);
    
    return () => clearTimeout(timeoutId);
  }, [isAuthenticated, token, navigate, currentUser]);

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
    children?: { name: NavItem; icon: React.ReactNode }[];
    adminOnly?: boolean;
  }[] = [
    { name: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    {
      name: 'Hospital Management',
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      name: 'User & Role Management',
      icon: <UserCog className="w-4 h-4" />,
    },
    {
      name: 'System Configuration',
      icon: <Settings className="w-4 h-4" />,
    },
    {
      name: 'Security & Access Control',
      icon: <ShieldCheck className="w-4 h-4" />,
    },
    {
      name: 'Database Management',
      icon: <Database className="w-4 h-4" />,
    },
    {
      name: 'Audit Logs',
      icon: <FileText className="w-4 h-4" />,
    },
    {
      name: 'System Monitoring',
      icon: <Activity className="w-4 h-4" />,
    },
    {
      name: 'Platform Analytics',
      icon: <BarChart3 className="w-4 h-4" />,
    },
    {
      name: 'Integration Settings',
      icon: <Zap className="w-4 h-4" />,
    },
    {
      name: 'Backup & Recovery',
      icon: <HardDrive className="w-4 h-4" />,
    },
    { name: 'Help & Support', icon: <MessageCircleQuestion className="w-4 h-4" /> },
  ];

  const filteredNav = isAdmin ? sidebarNav : sidebarNav.filter(item => !item.adminOnly);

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

  const [openSubNav, setOpenSubNav] = useState<NavItem | null>(null);

  const toggleSubNav = (navName: NavItem) => {
    setOpenSubNav(openSubNav === navName ? null : navName);
  };

  useEffect(() => {
    if (!logoText) {
      setLogoText("WU-CMS");
    }
  }, [logoText, setLogoText]);


  // Define CSS variables for header and footer heights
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
              <p className="text-[10px] text-muted-foreground leading-tight">Woldia University<br />Clinical Management</p>
            </div>
          </div>

          <nav className="space-y-1 flex-1">
            {filteredNav.map((item) => (
              <div key={item.name}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => toggleSubNav(item.name)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                        openSubNav === item.name || activeNav === item.name
                          ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/30'
                          : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:translate-x-1'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {item.icon}
                        {item.name}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openSubNav === item.name ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openSubNav === item.name && (
                      <div className="ml-6 mt-1 space-y-1">
                        {item.children.map((child) => (
                          <button
                            key={child.name}
                            onClick={() => handleNavClick(child.name)}
                            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-xs transition-all ${
                              activeNav === child.name
                                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                            }`}
                          >
                            {child.icon}
                            {child.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <button
                    onClick={() => handleNavClick(item.name)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      activeNav === item.name
                        ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/30'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:translate-x-1'
                    }`}
                  >
                    {item.icon}
                    {item.name}
                  </button>
                )}
              </div>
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

      {/* Main Content Area (including Header and scrollable Page Content) */}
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
                src="https://static.devv.ai/f3g694tm36yo.png"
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
                  placeholder="Search users, logs, settings..."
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
                        : currentUser?.name || 'User'}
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
            {activeNav === 'Dashboard' && (
              currentUser?.role === 'Super Admin' || currentUser?.role === 'System Admin' ? (
                <SuperAdminDashboard />
              ) : (
                <Dashboard />
              )
            )}
            {activeNav === 'Hospital Management' && <HospitalManagementPage />}
            {activeNav === 'User & Role Management' && <UserRoleManagementPage />}
            {activeNav === 'System Configuration' && <SystemConfigurationPage />}
            {activeNav === 'Security & Access Control' && <SecurityAccessControlPage />}
            {activeNav === 'Database Management' && <DatabaseManagementPage />}
            {activeNav === 'Audit Logs' && <AuditLogsPage />}
            {activeNav === 'System Monitoring' && <SystemMonitoringPage />}
            {activeNav === 'Platform Analytics' && <PlatformAnalyticsPage />}
            {activeNav === 'Integration Settings' && <IntegrationSettingsPage />}
            {activeNav === 'Backup & Recovery' && <BackupRecoveryPage />}
            {activeNav === 'Help & Support' && <HelpSupportPage />}
          </div>
        </main>

        {/* Footer - Fixed to bottom */}
        <footer
          className="fixed bottom-0 left-0 right-0 z-20
                     bg-background border-t border-border
                     lg:left-64
                     flex items-center justify-center p-3 text-sm text-muted-foreground"
          style={{ height: footerHeight }}
        >
          <Footer />
        </footer>
      </div>


      {/* Settings Dialog (styling adjusted for dark mode) */}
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

export default HomePage;