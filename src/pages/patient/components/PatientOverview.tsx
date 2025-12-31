import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Calendar,
  Clock,
  Heart,
  Activity,
  Pill,
  FileText,
  Phone,
  Download,
  MessageCircle,
  Bell
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

function PatientOverview() {
  const currentUser = useAuthStore((s) => s.user);

  // Mock patient data - in real app this would come from API
  const patientData = {
    upcomingAppointments: [
      {
        id: '1',
        date: '2024-12-26',
        time: '10:00 AM',
        doctor: 'Dr. Sarah Johnson',
        department: 'Cardiology',
        type: 'Follow-up'
      },
      {
        id: '2',
        date: '2024-12-28',
        time: '2:30 PM',
        doctor: 'Dr. Michael Chen',
        department: 'Laboratory',
        type: 'Lab Work'
      }
    ],
    recentResults: [
      {
        id: '1',
        test: 'Blood Pressure Check',
        date: '2024-12-20',
        result: '120/80 mmHg',
        status: 'Normal',
        doctor: 'Dr. Sarah Johnson'
      },
      {
        id: '2',
        test: 'Cholesterol Panel',
        date: '2024-12-18',
        result: 'Total: 180 mg/dL',
        status: 'Good',
        doctor: 'Dr. Sarah Johnson'
      }
    ],
    activePrescriptions: [
      {
        id: '1',
        medication: 'Lisinopril 10mg',
        dosage: 'Once daily',
        remaining: '25 days',
        prescribedBy: 'Dr. Sarah Johnson'
      },
      {
        id: '2',
        medication: 'Metformin 500mg',
        dosage: 'Twice daily',
        remaining: '15 days',
        prescribedBy: 'Dr. Sarah Johnson'
      }
    ],
    healthMetrics: {
      lastVisit: '2024-12-20',
      nextAppointment: '2024-12-26',
      activePrescriptions: 2,
      pendingResults: 1
    },
    notifications: [
      {
        id: '1',
        type: 'appointment',
        message: 'Appointment reminder: Tomorrow at 10:00 AM',
        time: '2 hours ago'
      },
      {
        id: '2',
        type: 'prescription',
        message: 'Prescription refill needed in 15 days',
        time: '1 day ago'
      }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Welcome back, {currentUser?.firstName}!
          </h1>
          <p className="text-muted-foreground">
            Here's your health overview for today
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-blue-600 border-blue-200">
            Patient ID: {currentUser?.patientId || 'PAT-2024-001'}
          </Badge>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Next Appointment</p>
                <p className="text-2xl font-bold">Dec 26</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <Pill className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Prescriptions</p>
                <p className="text-2xl font-bold">{patientData.activePrescriptions.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Recent Tests</p>
                <p className="text-2xl font-bold">{patientData.recentResults.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Bell className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Notifications</p>
                <p className="text-2xl font-bold">{patientData.notifications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Upcoming Appointments
            </CardTitle>
            <CardDescription>
              Your scheduled medical appointments
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {patientData.upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Clock className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">{appointment.doctor}</p>
                    <p className="text-sm text-muted-foreground">
                      {appointment.department} • {appointment.type}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {appointment.date} at {appointment.time}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              View All Appointments
            </Button>
          </CardContent>
        </Card>

        {/* Recent Test Results */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-600" />
              Recent Test Results
            </CardTitle>
            <CardDescription>
              Your latest medical test results
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {patientData.recentResults.map((result) => (
              <div key={result.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 rounded-lg">
                    <FileText className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">{result.test}</p>
                    <p className="text-sm text-muted-foreground">
                      {result.result}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {result.date} • Dr. {result.doctor}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={result.status === 'Normal' ? 'default' : 'secondary'}>
                    {result.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              <Activity className="w-4 h-4 mr-2" />
              View All Results
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Prescriptions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="w-5 h-5 text-green-600" />
              Active Prescriptions
            </CardTitle>
            <CardDescription>
              Your current medications and dosages
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {patientData.activePrescriptions.map((prescription) => (
              <div key={prescription.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 rounded-lg">
                    <Pill className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">{prescription.medication}</p>
                    <p className="text-sm text-muted-foreground">
                      {prescription.dosage}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Prescribed by {prescription.prescribedBy}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{prescription.remaining}</p>
                  <p className="text-xs text-muted-foreground">remaining</p>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              <Pill className="w-4 h-4 mr-2" />
              View All Prescriptions
            </Button>
          </CardContent>
        </Card>

        {/* Notifications & Reminders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-orange-600" />
              Notifications & Reminders
            </CardTitle>
            <CardDescription>
              Important updates and reminders
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {patientData.notifications.map((notification) => (
              <div key={notification.id} className="flex items-start gap-3 p-3 border rounded-lg">
                <div className="p-2 bg-orange-50 rounded-lg">
                  {notification.type === 'appointment' ? (
                    <Calendar className="w-4 h-4 text-orange-600" />
                  ) : (
                    <Pill className="w-4 h-4 text-orange-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{notification.message}</p>
                  <p className="text-xs text-muted-foreground">{notification.time}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-2">
              <Button className="flex-1" variant="outline">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact Doctor
              </Button>
              <Button className="flex-1" variant="outline">
                <Phone className="w-4 h-4 mr-2" />
                Emergency
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <Calendar className="w-6 h-6 text-blue-600" />
              <span className="text-sm">Request Appointment</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <Download className="w-6 h-6 text-green-600" />
              <span className="text-sm">Download Records</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <MessageCircle className="w-6 h-6 text-purple-600" />
              <span className="text-sm">Message Doctor</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <Heart className="w-6 h-6 text-red-600" />
              <span className="text-sm">Health Records</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default PatientOverview;