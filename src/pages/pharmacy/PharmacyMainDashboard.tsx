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
  Pill,
  Package,
  AlertTriangle,
  Calendar,
  CheckCircle,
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
  ShoppingCart,
  BarChart3,
  Activity
} from 'lucide-react';

// Import components
import PharmacyOverview from './components/PharmacyOverview';
import PendingPrescriptions from './components/PendingPrescriptions';
import DrugInventory from './components/DrugInventory';
import ExpiryAlerts from './components/ExpiryAlerts';
import LowStockAlerts from './components/LowStockAlerts';
import { usePharmacyData } from './hooks/usePharmacyData';

type NavItem = 
  | 'Dashboard'
  | 'Pending Prescriptions'
  | 'Approved Prescriptions'
  | 'Dispensed Prescriptions'
  | 'Drug Inventory'
  | 'Stock Management'
  | 'Low Stock Alerts'
  | 'Expiry Alerts'
  | 'Purchase Orders'
  | 'Reports'
  | 'Help & Support';

const PharmacyMainDashboard: React.FC = () => {
  const [activeNav, setActiveNav] = useState<NavItem>('Dashboard');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tempLogoText, setTempLogoText] = useState('WU-CMS');

  const currentUser = useAuthStore((s) => s.user);
  const { theme, logoText, toggleTheme, setLogoText } = useSettingsStore();
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const { dashboardData } = usePharmacyData();

  const sidebarNav: {
    name: NavItem;
    icon: React.ReactNode;
    description?: string;
  }[] = [
    { 
      name: 'Dashboard', 
      icon: <LayoutDashboard className="w-4 h-4" />,
      description: 'Pharmacy overview & metrics'
    },
    { 
      name: 'Pending Prescriptions', 
      icon: <AlertTriangle className="w-4 h-4" />,
      description: 'Verify & approve prescriptions'
    },
    { 
      name: 'Approved Prescriptions', 
      icon: <CheckCircle className="w-4 h-4" />,
      description: 'Ready for dispensing'
    },
    { 
      name: 'Dispensed Prescriptions', 
      icon: <Pill className="w-4 h-4" />,
      description: 'Completed dispensing'
    },
    { 
      name: 'Drug Inventory', 
      icon: <Package className="w-4 h-4" />,
      description: 'Manage drug stock'
    },
    { 
      name: 'Stock Management', 
      icon: <Activity className="w-4 h-4" />,
      description: 'Stock movements & tracking'
    },
    { 
      name: 'Low Stock Alerts', 
      icon: <ShoppingCart className="w-4 h-4" />,
      description: 'Reorder notifications'
    },
    { 
      name: 'Expiry Alerts', 
      icon: <Calendar className="w-4 h-4" />,
      description: 'Expiring medications'
    },
    { 
      name: 'Purchase Orders', 
      icon: <ShoppingCart className="w-4 h-4" />,
      description: 'Drug procurement'
    },
    { 
      name: 'Reports', 
      icon: <BarChart3 className="w-4 h-4" />,
      description: 'Pharmacy analytics'
    },
    { 
      name: 'Help & Support', 
      icon: <MessageCircleQuestion className="w-4 h-4" />,
      description: 'Drug information & help'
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
        return <PharmacyOverview />;
      case 'Pending Prescriptions':
        return (
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">All Prescriptions</h1>
              <p className="text-muted-foreground">View and manage all prescription orders</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h2 className="text-lg font-semibold mb-4">Pending Verification</h2>
                <PendingPrescriptions prescriptions={dashboardData.prescriptions.filter(p => p.status === 'Pending' || p.status === 'Needs Clarification')} />
              </div>
              <div>
                <h2 className="text-lg font-semibold mb-4">Approved & Ready</h2>
                <PendingPrescriptions prescriptions={dashboardData.prescriptions.filter(p => p.status === 'Approved')} />
              </div>
            </div>
          </div>
        );
      case 'Approved Prescriptions':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Approved Prescriptions</h1>
              <p className="text-muted-foreground">Verified prescriptions ready for dispensing</p>
            </div>
            <PendingPrescriptions prescriptions={dashboardData.prescriptions.filter(p => p.status === 'Approved')} />
          </div>
        );
      case 'Dispensed Prescriptions':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Dispensed Prescriptions</h1>
              <p className="text-muted-foreground">Completed prescription orders</p>
            </div>
            <PendingPrescriptions prescriptions={dashboardData.prescriptions.filter(p => p.status === 'Dispensed')} />
          </div>
        );
      case 'Drug Inventory':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Drug Inventory</h1>
              <p className="text-muted-foreground">Manage pharmaceutical stock and inventory</p>
            </div>
            <DrugInventory drugs={dashboardData.drugs} />
          </div>
        );
      case 'Low Stock Alerts':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Low Stock Alerts</h1>
              <p className="text-muted-foreground">Drugs requiring immediate reordering</p>
            </div>
            <LowStockAlerts alerts={dashboardData.lowStockAlerts} />
          </div>
        );
      case 'Expiry Alerts':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Expiry Alerts</h1>
              <p className="text-muted-foreground">Drugs nearing expiration dates</p>
            </div>
            <ExpiryAlerts alerts={dashboardData.expiryAlerts} />
          </div>
        );
      case 'Purchase Orders':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Purchase Orders</h1>
              <p className="text-muted-foreground">Manage drug procurement and orders</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Purchase Order System</p>
              <p>Create, track, and manage drug purchase orders with suppliers.</p>
            </div>
          </div>
        );
      case 'Reports':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Pharmacy Reports</h1>
              <p className="text-muted-foreground">Generate pharmacy performance and compliance reports</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Reports Module</p>
              <p>Daily, weekly, and monthly pharmacy reports and analytics.</p>
            </div>
          </div>
        );
      case 'Help & Support':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Help & Support</h1>
              <p className="text-muted-foreground">Pharmacy procedures and system help</p>
            </div>
            <div className="text-center py-12 text-muted-foreground">
              <MessageCircleQuestion className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Pharmacy Help</p>
              <p>Drug information, procedures, and system documentation for pharmacists.</p>
            </div>
          </div>
        );
      default:
        return <PharmacyOverview />;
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
              <p className="text-[10px] text-muted-foreground leading-tight">Pharmacy<br />Management System</p>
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
                  placeholder="Search drugs, prescriptions, patients..."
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
                  {dashboardData.lowStockItems + dashboardData.expiringDrugs}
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
                        : currentUser?.name || 'Pharmacist'}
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
          © 2024 Woldia University Clinical Management System - Pharmacy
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

export default PharmacyMainDashboard;