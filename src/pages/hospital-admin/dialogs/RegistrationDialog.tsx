import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { CheckCircle, Clock } from 'lucide-react';
import { PendingRegistration } from '../types';

interface RegistrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  registrations: PendingRegistration[];
  onApprove: (registration: PendingRegistration) => void;
  onReject: (registration: PendingRegistration) => void;
}

function RegistrationDialog({ 
  open, 
  onOpenChange, 
  registrations, 
  onApprove, 
  onReject 
}: RegistrationDialogProps) {
  const [selectedRegistration, setSelectedRegistration] = useState<PendingRegistration | null>(null);

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Doctor': return 'role-badge-doctor';
      case 'Nurse': return 'role-badge-nurse';
      case 'Staff': return 'role-badge-staff';
      default: return 'role-badge-staff';
    }
  };

  const handleApprove = () => {
    if (selectedRegistration) {
      onApprove(selectedRegistration);
      setSelectedRegistration(null);
      onOpenChange(false);
    }
  };

  const handleReject = () => {
    if (selectedRegistration) {
      onReject(selectedRegistration);
      setSelectedRegistration(null);
      onOpenChange(false);
    }
  };

  const handleClose = () => {
    setSelectedRegistration(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dialog-content">
        <DialogHeader>
          <DialogTitle>
            {selectedRegistration ? 'Review Registration' : 'Pending Registrations'}
          </DialogTitle>
          <DialogDescription>
            {selectedRegistration 
              ? 'Review and approve or reject this registration'
              : 'Review and approve or reject staff registrations'
            }
          </DialogDescription>
        </DialogHeader>
        
        {selectedRegistration ? (
          <div className="registration-review">
            <div className="review-field">
              <Label>Name</Label>
              <p>{selectedRegistration.name}</p>
            </div>
            <div className="review-field">
              <Label>Role</Label>
              <Badge className={getRoleColor(selectedRegistration.role)}>
                {selectedRegistration.role}
              </Badge>
            </div>
            <div className="review-field">
              <Label>Department</Label>
              <p>{selectedRegistration.department}</p>
            </div>
            <div className="review-field">
              <Label>Email</Label>
              <p>{selectedRegistration.email}</p>
            </div>
            <div className="review-field">
              <Label>Phone</Label>
              <p>{selectedRegistration.phone}</p>
            </div>
            <div className="review-field">
              <Label>Experience</Label>
              <p>{selectedRegistration.experience}</p>
            </div>
            {selectedRegistration.specialty && (
              <div className="review-field">
                <Label>Specialty</Label>
                <p>{selectedRegistration.specialty}</p>
              </div>
            )}
            <div className="review-field">
              <Label>Submitted Date</Label>
              <p>{new Date(selectedRegistration.submittedDate).toLocaleDateString()}</p>
            </div>
          </div>
        ) : (
          <div className="registrations-list">
            {registrations.map((registration) => (
              <div key={registration.id} className="registration-item">
                <div className="registration-info">
                  <div className="registration-header">
                    <span className="registration-name">{registration.name}</span>
                    <Badge className={getRoleColor(registration.role)} variant="outline">
                      {registration.role}
                    </Badge>
                  </div>
                  <p className="registration-department">{registration.department}</p>
                  <p className="registration-date">
                    <Clock className="icon-xs" />
                    {new Date(registration.submittedDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="registration-actions">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setSelectedRegistration(registration)}
                  >
                    Review
                  </Button>
                </div>
              </div>
            ))}
            {registrations.length === 0 && (
              <p className="empty-state">No pending registrations</p>
            )}
          </div>
        )}
        
        <DialogFooter>
          {selectedRegistration ? (
            <>
              <Button variant="outline" onClick={handleReject}>
                Reject
              </Button>
              <Button onClick={handleApprove} className="approve-button">
                <CheckCircle className="icon-sm mr-2" />
                Approve
              </Button>
            </>
          ) : (
            <Button onClick={handleClose}>
              Close
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default RegistrationDialog;