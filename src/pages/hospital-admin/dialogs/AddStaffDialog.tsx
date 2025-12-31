import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Department, NewStaff } from '../types';

interface AddStaffDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  departments: Department[];
  onAddStaff: (staff: NewStaff) => boolean;
}

function AddStaffDialog({ open, onOpenChange, departments, onAddStaff }: AddStaffDialogProps) {
  const [newStaff, setNewStaff] = useState<NewStaff>({
    name: '',
    role: 'Doctor',
    department: '',
    email: '',
    phone: '',
    specialty: ''
  });

  const handleSubmit = () => {
    const success = onAddStaff(newStaff);
    if (success) {
      setNewStaff({ name: '', role: 'Doctor', department: '', email: '', phone: '', specialty: '' });
      onOpenChange(false);
    }
  };

  const handleClose = () => {
    setNewStaff({ name: '', role: 'Doctor', department: '', email: '', phone: '', specialty: '' });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dialog-content">
        <DialogHeader>
          <DialogTitle>Add New Staff Member</DialogTitle>
          <DialogDescription>
            Add a new doctor, nurse, or staff member
          </DialogDescription>
        </DialogHeader>
        
        <div className="dialog-form">
          <div className="form-field">
            <Label>Full Name *</Label>
            <Input
              value={newStaff.name}
              onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
              placeholder="e.g., Dr. Jane Smith"
            />
          </div>
          
          <div className="form-field">
            <Label>Role *</Label>
            <Select value={newStaff.role} onValueChange={(value) => setNewStaff({ ...newStaff, role: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Doctor">Doctor</SelectItem>
                <SelectItem value="Nurse">Nurse</SelectItem>
                <SelectItem value="Staff">Staff</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="form-field">
            <Label>Department *</Label>
            <Select value={newStaff.department} onValueChange={(value) => setNewStaff({ ...newStaff, department: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((dept) => (
                  <SelectItem key={dept.id} value={dept.name}>
                    {dept.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="form-field">
            <Label>Email *</Label>
            <Input
              type="email"
              value={newStaff.email}
              onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
              placeholder="email@hospital.com"
            />
          </div>
          
          <div className="form-field">
            <Label>Phone</Label>
            <Input
              value={newStaff.phone}
              onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
              placeholder="+1-555-0123"
            />
          </div>
          
          {newStaff.role === 'Doctor' && (
            <div className="form-field">
              <Label>Specialty</Label>
              <Input
                value={newStaff.specialty}
                onChange={(e) => setNewStaff({ ...newStaff, specialty: e.target.value })}
                placeholder="e.g., Cardiology"
              />
            </div>
          )}
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Staff Member</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddStaffDialog;