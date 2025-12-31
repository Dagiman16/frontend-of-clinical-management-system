import React, { useState } from 'react';
import { useSettingsStore } from '@/store/settings-store';
import woldiaLogo from '@/assets/images/woldia_university_logo.jpg';
import {
  LayoutDashboard,
  Building2,
  Users,
  FileText,
  BarChart3,
  Settings as SettingsIcon,
  MessageCircleQuestion,
  Calendar,
  Bed,
  Activity,
  Shield,
  Database
} from 'lucide-react';

// Import components (placeholder components for now)
// import HospitalOverview from './components/HospitalOverview';
// import DepartmentManagement from './components/DepartmentManagement';
// import StaffManagement from './components/StaffManagement';
// import PatientFlow from './components/PatientFlow';
// import ResourceManagement from './components/ResourceManagement';
// import { useHospitalAdminData } from './hooks/useHospitalAdminData';

type NavItem = 
  | 'Dashboard'
  | 'Department Management'
  | 'Staff Management'
  | 'Patient Flow'
  | 'Resource Management'
  | 'Bed Management'
  | 'Appointment Scheduling'
  | 'Reports & Analytics'
  | 'Quality Control'
  | 'Compliance'
  | 'Settings'
  | 'Help & Support';

const HospitalAdminMainDashboard: React.FC = () => {
  const [activeNav, setActiveNav] = useState<NavItem>('Dashboard');
  const { logoText } = useSettingsStore();

  const sidebarNav: {
    name: NavItem;
    icon: React.ReactNode;
    description?: string;
  }[] = [
    { 
      name: 'Dashboard', 
      icon: <LayoutDashboard className="w-4 h-4" />,
      description: 'Hospital overview'
    },
    { 
      name: 'Department Management', 
      icon: <Building2 className="w-4 h-4" />,
      description: 'Manage departments'
    },
    { 
      name: 'Staff Management', 
      icon: <Users className="w-4 h-4" />,
      description: 'Staff & personnel'
    },
    { 
      name: 'Patient Flow', 
      icon: <Activity className="w-4 h-4" />,
      description: 'Patient management'
    },
    { 
      name: 'Resource Management', 
      icon: <Database className="w-4 h-4" />,
      description: 'Hospital resources'
    },
    { 
      name: 'Bed Management', 
      icon: <Bed className="w-4 h-4" />,
      description: 'Bed allocation'
    },
    { 
      name: 'Appointment Scheduling', 
      icon: <Calendar className="w-4 h-4" />,
      description: 'Schedule management'
    },
    { 
      name: 'Reports & Analytics', 
      icon: <BarChart3 className="w-4 h-4" />,
      description: 'Hospital reports'
    },
    { 
      name: 'Quality Control', 
      icon: <Shield className="w-4 h-4" />,
      description: 'Quality assurance'
    },
    { 
      name: 'Compliance', 
      icon: <FileText className="w-4 h-4" />,
      description: 'Regulatory compliance'
    },
    { 
      name: 'Settings', 
      icon: <SettingsIcon className="w-4 h-4" />,
      description: 'Hospital settings'
    },
    { 
      name: 'Help & Support', 
      icon: <MessageCircleQuestion className="w-4 h-4" />,
      description: 'Hospital admin help'
    }
  ];

  const handleNavClick = (item: NavItem) => {
    setActiveNav(item);
  };

  const renderContent = () => {
    switch (activeNav) {
      case 'Dashboard':
        return (
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Hospital Overview</h1>
              <p className="text-muted-foreground">Hospital administration dashboard</p>
            </div>
            <div className="bg-card rounded-lg border p-6">
              <p className="text-muted-foreground">Hospital overview functionality coming soon...</p>
            </div>
          </div>
        );
      case 'Department Management':
        return (
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Department Management</h1>
              <p className="text-muted-foreground">Manage hospital departments and their operations</p>
            </div>
            <div className="bg-card rounded-lg border p-6">
              <p className="text-muted-foreground">Department management functionality coming soon...</p>
            </div>
          </div>
        );
      case 'Staff Management':
        return (
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Staff Management</h1>
              <p className="text-muted-foreground">Manage hospital staff and personnel</p>
            </div>
            <div className="bg-card rounded-lg border p-6">
              <p className="text-muted-foreground">Staff management functionality coming soon...</p>
            </div>
          </div>
        );
      default:
        return (
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">{activeNav}</h1>
              <p className="text-muted-foreground">This section is under development</p>
            </div>
            <div className="bg-card rounded-lg border p-6">
              <p className="text-muted-foreground">{activeNav} functionality coming soon...</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
        <div className="flex h-16 items-center px-4">
          <div className="flex items-center space-x-4">
            <img 
              src={woldiaLogo} 
              alt="Woldia University Logo" 
              className="h-8 w-8 rounded-full"
            />
            <h1 className="text-xl font-bold text-foreground">{logoText}</h1>
          </div>
          
          <div className="ml-auto flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">
              Hospital Admin Dashboard
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-card/50 min-h-[calc(100vh-4rem)]">
          <nav className="p-4 space-y-2">
            {sidebarNav.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.name)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeNav === item.name
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                {item.icon}
                <span className="text-sm font-medium">{item.name}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default HospitalAdminMainDashboard;