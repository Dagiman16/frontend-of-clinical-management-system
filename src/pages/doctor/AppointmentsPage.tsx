import { useState, useEffect } from 'react';
import { Calendar, Clock, Plus, Search, User, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import './AppointmentsPage.css';

interface Appointment {
  _id: string;
  patientName: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  type: string;
  status: string;
  reason: string;
  department?: string;
}

const getStatusBadgeClass = (status: string) => {
  const statusMap: Record<string, string> = {
    'Scheduled': 'status-badge-scheduled',
    'Confirmed': 'status-badge-confirmed',
    'In Progress': 'status-badge-in-progress',
    'Completed': 'status-badge-completed',
    'Cancelled': 'status-badge-cancelled',
    'No Show': 'status-badge-no-show',
  };
  return statusMap[status] || 'status-badge-scheduled';
};

export default function AppointmentsPage() {
  const { token } = useAuthStore();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    appointmentDate: '',
    appointmentTime: '',
    type: 'Consultation',
    status: 'Scheduled',
    reason: '',
    department: '',
  });

  useEffect(() => {
    fetchAppointments();
  }, []);

  useEffect(() => {
    filterAppointments();
  }, [appointments, searchQuery, statusFilter]);

  const fetchAppointments = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const data = await api.appointments.getAll(token) as any;
      setAppointments(data);
    } catch (error) {
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const filterAppointments = () => {
    let filtered = appointments;

    if (searchQuery) {
      filtered = filtered.filter(apt =>
        apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.doctorName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(apt => apt.status === statusFilter);
    }

    setFilteredAppointments(filtered);
  };

  const handleSubmit = async () => {
    if (!token) return;
    
    if (!formData.patientName || !formData.doctorName || !formData.appointmentDate || !formData.appointmentTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      if (editingAppointment) {
        await api.appointments.update(token, editingAppointment._id, formData);
        toast.success('Appointment updated successfully');
      } else {
        await api.appointments.create(token, formData);
        toast.success('Appointment created successfully');
      }
      
      setShowDialog(false);
      resetForm();
      fetchAppointments();
    } catch (error) {
      toast.error('Failed to save appointment');
    }
  };

  const handleEdit = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setFormData({
      patientName: appointment.patientName,
      doctorName: appointment.doctorName,
      appointmentDate: appointment.appointmentDate.split('T')[0],
      appointmentTime: appointment.appointmentTime,
      type: appointment.type,
      status: appointment.status,
      reason: appointment.reason,
      department: appointment.department || '',
    });
    setShowDialog(true);
  };

  const handleDelete = async (id: string) => {
    if (!token || !confirm('Are you sure you want to delete this appointment?')) return;
    
    try {
      await api.appointments.delete(token, id);
      toast.success('Appointment deleted successfully');
      fetchAppointments();
    } catch (error) {
      toast.error('Failed to delete appointment');
    }
  };

  const resetForm = () => {
    setFormData({
      patientName: '',
      doctorName: '',
      appointmentDate: '',
      appointmentTime: '',
      type: 'Consultation',
      status: 'Scheduled',
      reason: '',
      department: '',
    });
    setEditingAppointment(null);
  };

  return (
    <div className="appointments-page">
      {/* Header */}
      <div className="appointments-header">
        <div>
          <h1 className="appointments-title">Appointments</h1>
          <p className="appointments-subtitle">
            Showing {filteredAppointments.length} of {appointments.length} appointments
          </p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setShowDialog(true);
          }}
          className="new-appointment-button"
        >
          <Plus className="icon-sm mr-2" />
          New Appointment
        </Button>
      </div>

      {/* Filters */}
      <Card className="filters-card">
        <div className="filters-container">
          <div className="search-container">
            <Search className="search-icon" />
            <Input
              placeholder="Search by patient or doctor name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="status-filter">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Scheduled">Scheduled</SelectItem>
              <SelectItem value="Confirmed">Confirmed</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Appointments List */}
      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      ) : (
        <div className="appointments-grid">
          {filteredAppointments.map((appointment) => (
            <Card key={appointment._id} className="appointment-card">
              <div className="appointment-card-content">
                <div className="appointment-details">
                  <div className="appointment-patient">
                    <User className="icon-sm icon-muted" />
                    <span className="appointment-patient-name">{appointment.patientName}</span>
                    <Badge className={getStatusBadgeClass(appointment.status)}>
                      {appointment.status}
                    </Badge>
                  </div>
                  <div className="appointment-doctor">
                    <Stethoscope className="icon-sm" />
                    <span>Dr. {appointment.doctorName}</span>
                  </div>
                  <div className="appointment-datetime">
                    <div className="appointment-date">
                      <Calendar className="icon-sm" />
                      {new Date(appointment.appointmentDate).toLocaleDateString()}
                    </div>
                    <div className="appointment-time">
                      <Clock className="icon-sm" />
                      {appointment.appointmentTime}
                    </div>
                  </div>
                  <p className="appointment-reason">{appointment.reason}</p>
                </div>
                <div className="appointment-actions">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(appointment)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(appointment._id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
          {filteredAppointments.length === 0 && (
            <Card className="appointments-empty">
              <p className="appointments-empty-text">No appointments found</p>
            </Card>
          )}
        </div>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="appointment-dialog">
          <DialogHeader>
            <DialogTitle>{editingAppointment ? 'Edit' : 'New'} Appointment</DialogTitle>
          </DialogHeader>
          <div className="appointment-form">
            <div className="form-field">
              <Label>Patient Name *</Label>
              <Input
                value={formData.patientName}
                onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                placeholder="John Doe"
              />
            </div>
            <div className="form-field">
              <Label>Doctor Name *</Label>
              <Input
                value={formData.doctorName}
                onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                placeholder="Dr. Smith"
              />
            </div>
            <div className="form-field">
              <Label>Date *</Label>
              <Input
                type="date"
                value={formData.appointmentDate}
                onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
              />
            </div>
            <div className="form-field">
              <Label>Time *</Label>
              <Input
                type="time"
                value={formData.appointmentTime}
                onChange={(e) => setFormData({ ...formData, appointmentTime: e.target.value })}
              />
            </div>
            <div className="form-field">
              <Label>Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Consultation">Consultation</SelectItem>
                  <SelectItem value="Follow-up">Follow-up</SelectItem>
                  <SelectItem value="Emergency">Emergency</SelectItem>
                  <SelectItem value="Surgery">Surgery</SelectItem>
                  <SelectItem value="Checkup">Checkup</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="form-field">
              <Label>Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Scheduled">Scheduled</SelectItem>
                  <SelectItem value="Confirmed">Confirmed</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="form-field full-width">
              <Label>Reason *</Label>
              <Input
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="Reason for appointment"
              />
            </div>
            <div className="form-field full-width">
              <Label>Department</Label>
              <Input
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                placeholder="Cardiology, Neurology, etc."
              />
            </div>
          </div>
          <DialogFooter className="dialog-footer">
            <Button variant="outline" onClick={() => setShowDialog(false)}>Cancel</Button>
            <Button onClick={handleSubmit} className="dialog-submit-button">
              {editingAppointment ? 'Update' : 'Create'} Appointment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
