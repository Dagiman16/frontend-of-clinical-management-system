import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { NewDepartment } from '../types';

interface AddDepartmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddDepartment: (department: NewDepartment) => boolean;
}

function AddDepartmentDialog({ open, onOpenChange, onAddDepartment }: AddDepartmentDialogProps) {
  const [newDepartment, setNewDepartment] = useState<NewDepartment>({
    name: '',
    head: '',
    capacity: 0,
    description: ''
  });

  const handleSubmit = () => {
    const success = onAddDepartment(newDepartment);
    if (success) {
      setNewDepartment({ name: '', head: '', capacity: 0, description: '' });
      onOpenChange(false);
    }
  };

  const handleClose = () => {
    setNewDepartment({ name: '', head: '', capacity: 0, description: '' });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dialog-content">
        <DialogHeader>
          <DialogTitle>Add New Department</DialogTitle>
          <DialogDescription>
            Create a new department for your hospital
          </DialogDescription>
        </DialogHeader>
        
        <div className="dialog-form">
          <div className="form-field">
            <Label>Department Name *</Label>
            <Input
              value={newDepartment.name}
              onChange={(e) => setNewDepartment({ ...newDepartment, name: e.target.value })}
              placeholder="e.g., Cardiology"
            />
          </div>
          
          <div className="form-field">
            <Label>Department Head *</Label>
            <Input
              value={newDepartment.head}
              onChange={(e) => setNewDepartment({ ...newDepartment, head: e.target.value })}
              placeholder="e.g., Dr. John Smith"
            />
          </div>
          
          <div className="form-field">
            <Label>Capacity</Label>
            <Input
              type="number"
              value={newDepartment.capacity}
              onChange={(e) => setNewDepartment({ ...newDepartment, capacity: Number(e.target.value) })}
              placeholder="Maximum patients"
            />
          </div>
          
          <div className="form-field">
            <Label>Description</Label>
            <Textarea
              value={newDepartment.description}
              onChange={(e) => setNewDepartment({ ...newDepartment, description: e.target.value })}
              placeholder="Department description..."
            />
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Department</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddDepartmentDialog;