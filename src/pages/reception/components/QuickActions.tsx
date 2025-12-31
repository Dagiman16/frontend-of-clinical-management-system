import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  UserPlus,
  Calendar,
  Search,
  Phone,
  CreditCard,
  FileText,
  Clock,
  Users
} from 'lucide-react';
import PatientRegistration from './PatientRegistration';
import AppointmentBooking from './AppointmentBooking';
import PatientSearch from './PatientSearch';

const QuickActions: React.FC = () => {
  const [activeDialog, setActiveDialog] = useState<string | null>(null);

  const quickActions = [
    {
      id: 'register',
      title: 'New Patient',
      description: 'Register new patient',
      icon: <UserPlus className="w-5 h-5" />,
      color: 'bg-blue-500 hover:bg-blue-600',
      component: PatientRegistration
    },
    {
      id: 'appointment',
      title: 'Book Appointment',
      description: 'Schedule new appointment',
      icon: <Calendar className="w-5 h-5" />,
      color: 'bg-green-500 hover:bg-green-600',
      component: AppointmentBooking
    },
    {
      id: 'search',
      title: 'Find Patient',
      description: 'Search patient records',
      icon: <Search className="w-5 h-5" />,
      color: 'bg-purple-500 hover:bg-purple-600',
      component: PatientSearch
    },
    {
      id: 'emergency',
      title: 'Emergency Check-in',
      description: 'Quick emergency registration',
      icon: <Clock className="w-5 h-5" />,
      color: 'bg-red-500 hover:bg-red-600',
      action: () => {
        console.log('Emergency check-in initiated');
        alert('Emergency check-in process started. Patient will be prioritized.');
      }
    },
    {
      id: 'insurance',
      title: 'Verify Insurance',
      description: 'Check insurance coverage',
      icon: <CreditCard className="w-5 h-5" />,
      color: 'bg-orange-500 hover:bg-orange-600',
      action: () => {
        console.log('Insurance verification started');
        alert('Insurance verification system opened.');
      }
    },
    {
      id: 'reports',
      title: 'Daily Reports',
      description: 'View reception reports',
      icon: <FileText className="w-5 h-5" />,
      color: 'bg-indigo-500 hover:bg-indigo-600',
      action: () => {
        console.log('Daily reports accessed');
        alert('Daily reception reports are being generated...');
      }
    },
    {
      id: 'call',
      title: 'Call Patient',
      description: 'Make patient call',
      icon: <Phone className="w-5 h-5" />,
      color: 'bg-teal-500 hover:bg-teal-600',
      action: () => {
        const phone = prompt('Enter patient phone number:');
        if (phone) {
          console.log('Calling patient:', phone);
          alert(`Calling ${phone}...`);
        }
      }
    },
    {
      id: 'waiting',
      title: 'Waiting Room',
      description: 'Manage waiting area',
      icon: <Users className="w-5 h-5" />,
      color: 'bg-cyan-500 hover:bg-cyan-600',
      action: () => {
        console.log('Waiting room management opened');
        alert('Waiting room management system opened.');
      }
    }
  ];

  const handleActionClick = (action: any) => {
    if (action.action) {
      action.action();
    } else if (action.component) {
      setActiveDialog(action.id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action) => (
          <div key={action.id}>
            {action.component ? (
              <Dialog 
                open={activeDialog === action.id} 
                onOpenChange={(open) => setActiveDialog(open ? action.id : null)}
              >
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className={`w-full h-auto p-4 flex flex-col items-center gap-2 text-white border-0 ${action.color}`}
                    onClick={() => handleActionClick(action)}
                  >
                    {action.icon}
                    <div className="text-center">
                      <div className="font-medium text-sm">{action.title}</div>
                      <div className="text-xs opacity-90">{action.description}</div>
                    </div>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      {action.icon}
                      {action.title}
                    </DialogTitle>
                    <DialogDescription>
                      {action.description}
                    </DialogDescription>
                  </DialogHeader>
                  <action.component onClose={() => setActiveDialog(null)} />
                </DialogContent>
              </Dialog>
            ) : (
              <Button
                variant="outline"
                className={`w-full h-auto p-4 flex flex-col items-center gap-2 text-white border-0 ${action.color}`}
                onClick={() => handleActionClick(action)}
              >
                {action.icon}
                <div className="text-center">
                  <div className="font-medium text-sm">{action.title}</div>
                  <div className="text-xs opacity-90">{action.description}</div>
                </div>
              </Button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-muted rounded-lg">
        <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Quick Stats
        </h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">12</div>
            <div className="text-muted-foreground">Checked In</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-orange-600">8</div>
            <div className="text-muted-foreground">Waiting</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">15</div>
            <div className="text-muted-foreground">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-purple-600">5</div>
            <div className="text-muted-foreground">New Today</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;