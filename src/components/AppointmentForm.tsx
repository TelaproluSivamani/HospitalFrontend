import React, { useState } from 'react';
import { LoadingButton } from '@/components/ui/loading-button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Calendar, Clock, User, Stethoscope } from 'lucide-react';
import type { Appointment } from '@/types/appointment';

interface AppointmentFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
}

const AppointmentForm: React.FC<AppointmentFormProps> = ({ open, onOpenChange, onSubmit }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    gender: '',
    date: '',
    time: '',
    symptoms: '',
    type: '',
    doctor: ''
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate form
      if (!formData.patientName || !formData.age || !formData.gender || !formData.date || !formData.time) {
        toast({
          variant: "destructive",
          title: "Missing Information",
          description: "Please fill in all required fields.",
        });
        return;
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newAppointment: Omit<Appointment, 'id' | 'status'> = {
        patientName: formData.patientName,
        age: parseInt(formData.age),
        gender: formData.gender as 'Male' | 'Female' | 'Other',
        date: formData.date,
        time: formData.time,
        symptoms: formData.symptoms,
        type: formData.type as 'In-Person' | 'Virtual',
        doctor: formData.doctor || 'Dr. Smith'
      };

      onSubmit(newAppointment);
      
      toast({
        title: "Appointment Booked!",
        description: "Your appointment has been scheduled successfully.",
      });

      // Reset form
      setFormData({
        patientName: '',
        age: '',
        gender: '',
        date: '',
        time: '',
        symptoms: '',
        type: '',
        doctor: ''
      });

      onOpenChange(false);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to book appointment. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span>Book New Appointment</span>
          </DialogTitle>
          <DialogDescription>
            Fill in the patient details to schedule an appointment.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Information */}
          <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2 text-sm font-medium text-foreground">
              <User className="h-4 w-4" />
              <span>Patient Information</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Patient Name *</Label>
                <Input
                  id="patientName"
                  name="patientName"
                  placeholder="Full name"
                  value={formData.patientName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  placeholder="Age"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Gender *</Label>
              <Select onValueChange={(value) => handleSelectChange('gender', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Appointment Details */}
          <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2 text-sm font-medium text-foreground">
              <Clock className="h-4 w-4" />
              <span>Appointment Details</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="time">Time *</Label>
                <Input
                  id="time"
                  name="time"
                  type="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Appointment Type</Label>
              <Select onValueChange={(value) => handleSelectChange('type', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select appointment type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="In-Person">In-Person Visit</SelectItem>
                  <SelectItem value="Virtual">Virtual Consultation</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="doctor">Preferred Doctor</Label>
              <Select onValueChange={(value) => handleSelectChange('doctor', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select doctor (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dr. Smith">Dr. Smith - General Practice</SelectItem>
                  <SelectItem value="Dr. Johnson">Dr. Johnson - Cardiology</SelectItem>
                  <SelectItem value="Dr. Williams">Dr. Williams - Pediatrics</SelectItem>
                  <SelectItem value="Dr. Brown">Dr. Brown - Dermatology</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Medical Information */}
          <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2 text-sm font-medium text-foreground">
              <Stethoscope className="h-4 w-4" />
              <span>Medical Information</span>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="symptoms">Symptoms / Reason for Visit</Label>
              <Textarea
                id="symptoms"
                name="symptoms"
                placeholder="Please describe your symptoms or reason for the appointment..."
                value={formData.symptoms}
                onChange={handleInputChange}
                rows={3}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <LoadingButton
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </LoadingButton>
            <LoadingButton
              type="submit"
              variant="medical"
              className="flex-1"
              loading={isLoading}
            >
              Book Appointment
            </LoadingButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentForm;