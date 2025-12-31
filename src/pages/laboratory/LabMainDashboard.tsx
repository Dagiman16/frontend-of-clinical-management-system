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
  TestTube,
  FlaskConical,
  AlertTriangle,
  CheckCircle,
  Microscope,
  FileText,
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
  Search,
  Activity,
  Calendar,
  BarChart3
} from 'lucide-react';

// Import components
import LabOverview from './components/LabOverview';
import PendingTests from './components/PendingTests';
import CompletedTests from './components/CompletedTests';
import UrgentTests from './components/UrgentTests';
import EquipmentStatus from './components/EquipmentStatus';
import { useLabData } from './hooks/useLabData';

type NavItem = 
  | 'Dashboard'
  | 'Test Requests'
  | 'Pending Tests'
  | 'In Progress Tests'
  | 'Completed Tests'
  | 'Urgent Tests'
  | 'Test Results Entry'
  | 'Equipment Management'
  | 'Quality Control'
  | 'Reports'
  | 'Help & Support';

const LabMainDashboard: React.FC = () => {
  const [activeNav, setActiveNav] = useState<NavItem>('Dashboard');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tempLogoText, setTempLogoText] = useState('WU-CMS');

  const currentUser = useAuthStore((s) => s.user);
  const { theme, logoText, toggleTheme, setLogoText } = useSettingsStore();
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const { dashboardData } = useLabData();

  const sidebarNav: {
    name: NavItem;
    icon: React.ReactNode;
    description?: string;
  }[] = [
    { 
      name: 'Dashboard', 
      icon: <LayoutDashboard className="w-4 h-4" />,
      description: 'Lab overview'
    },
    { 
      name: 'Test Requests', 
      icon: <FileText className="w-4 h-4" />,
      description: 'View all requests'
    },
    { 
      name: 'Pending Tests', 
      icon: <TestTube className="w-4 h-4" />,
      description: 'Tests to process'
    },
    { 
      name: 'In Progress Tests', 
      icon: <FlaskConical className="w-4 h-4" />,
      description: 'Currently running'
    },
    { 
      name: 'Completed Tests', 
      icon: <CheckCircle className="w-4 h-4" />,
      description: 'Finished tests'
    },
    { 
      name: 'Urgent Tests', 
      icon: <AlertTriangle className="w-4 h-4" />,
      description: 'STAT & urgent'
    },
    { 
      name: 'Test Results Entry', 
      icon: <Activity className="w-4 h-4" />,
      description: 'Enter results'
    },
    { 
      name: 'Equipment Management', 
      icon: <Microscope className="w-4 h-4" />,
      description: 'Lab equipment'
    },
    { 
      name: 'Quality Control', 
      icon: <BarChart3 className="w-4 h-4" />,
      description: 'QC monitoring'
    },
    { 
      name: 'Reports', 
      icon: <FileText className="w-4 h-4" />,
      description: 'Lab reports'
    },
    { 
      name: 'Help & Support', 
      icon: <MessageCircleQuestion className="w-4 h-4" />,
      description: 'Lab help'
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
        return <LabOverview />;
      case 'Test Requests':
        return (
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">All Test Requests</h1>
              <p className="text-muted-foreground">View and manage all laboratory test requests</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h2 className="text-lg font-semibold mb-4">Pending Requests</h2>
                <PendingTests testRequests={dashboardData.testRequests.filter(t => t.status === 'Pending')} />
              </div>
              <div>
                <h2 className="text-lg font-semibold mb-4">In Progress</h2>
                <PendingTests testRequests={dashboardData.testRequests.filter(t => t.status === 'In Progress')} />
              </div>
            </div>
          </div>
        );
      case 'Pending Tests':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Pending Tests</h1>
              <p className="text-muted-foreground">Tests awaiting processing and specimen collection</p>
            </div>
            <PendingTests testRequests={dashboardData.testRequests.filter(t => t.status === 'Pending')} />
          </div>
        );
      case 'In Progress Tests':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">In Progress Tests</h1>
              <p className="text-muted-foreground">Tests currently being processed</p>
            </div>
            <PendingTests testRequests={dashboardData.testRequests.filter(t => t.status === 'In Progress')} />
          </div>
        );
      case 'Completed Tests':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Completed Tests</h1>
              <p className="text-muted-foreground">View completed test results and reports</p>
            </div>
            <CompletedTests testResults={dashboardData.testResults} />
          </div>
        );
      case 'Urgent Tests':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Urgent Tests</h1>
              <p className="text-muted-foreground">STAT and urgent priority tests requiring immediate attention</p>
            </div>
            <UrgentTests testRequests={dashboardData.testRequests.filter(t => t.priority === 'Urgent' || t.priority === 'STAT')} />
          </div>
        );
      case 'Test Results Entry':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Test Results Entry</h1>
              <p className="text-muted-foreground">Enter and validate test results</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <Activity className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Results Entry System</p>
              <p>Enter test results, validate data, and generate reports.</p>
            </div>
          </div>
        );
      case 'Equipment Management':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Equipment Management</h1>
              <p className="text-muted-foreground">Monitor and manage laboratory equipment</p>
            </div>
            <EquipmentStatus equipment={dashboardData.equipment} />
          </div>
        );
      case 'Quality Control':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Quality Control</h1>
              <p className="text-muted-foreground">Monitor quality control tests and results</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Quality Control System</p>
              <p>Monitor QC tests, control charts, and quality metrics.</p>
            </div>
          </div>
        );
      case 'Reports':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Laboratory Reports</h1>
              <p className="text-muted-foreground">Generate and view laboratory reports</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Reports Module</p>
              <p>Daily, weekly, and monthly laboratory reports and analytics.</p>
            </div>
          </div>
        );
      case 'Help & Support':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Help & Support</h1>
              <p className="text-muted-foreground">Laboratory procedures and system help</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <MessageCircleQuestion className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Laboratory Help</p>
              <p>Procedures, protocols, and system documentation for lab technicians.</p>
            </div>
          </div>
        );
      default:
        return <LabOverview />;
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
              <p className="text-[10px] text-muted-foreground leading-tight">Laboratory<br />Management System</p>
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
                  placeholder="Search tests, patients, equipment..."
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
                  {dashboardData.urgentTests}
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
                        : currentUser?.name || 'Lab Technician'}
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
          © 2024 Woldia University Clinical Management System - Laboratory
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

export default LabMainDashboard;