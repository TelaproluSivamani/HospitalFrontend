import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LoadingButton } from '@/components/ui/loading-button';
import { Calendar, Clock, User, Video, MapPin, Stethoscope } from 'lucide-react';
import type { Appointment } from '@/types/appointment';

interface AppointmentCardProps {
  appointment: Appointment;
  onReschedule?: (id: string) => void;
  onCancel?: (id: string) => void;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({ 
  appointment, 
  onReschedule, 
  onCancel 
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'Completed':
        return 'bg-success/10 text-success border-success/20';
      case 'Cancelled':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'Virtual' ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <Card className="shadow-card hover:shadow-elevated transition-all duration-300">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <CardTitle className="flex items-center space-x-2 text-lg">
            <User className="h-5 w-5 text-primary" />
            <span>{appointment.patientName}</span>
          </CardTitle>
          <Badge className={getStatusColor(appointment.status)}>
            {appointment.status}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Patient Info */}
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <span>{appointment.age} years old</span>
          <span>•</span>
          <span>{appointment.gender}</span>
        </div>

        {/* Date & Time */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-primary" />
              <span className="font-medium">{formatDate(appointment.date)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="font-medium">{formatTime(appointment.time)}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {getTypeIcon(appointment.type)}
            <span className="text-sm font-medium">{appointment.type}</span>
          </div>
        </div>

        {/* Doctor */}
        {appointment.doctor && (
          <div className="flex items-center space-x-2 text-sm">
            <Stethoscope className="h-4 w-4 text-secondary" />
            <span>with {appointment.doctor}</span>
          </div>
        )}

        {/* Symptoms */}
        {appointment.symptoms && (
          <div className="bg-muted/30 p-3 rounded-md">
            <p className="text-sm font-medium text-foreground mb-1">Reason for visit:</p>
            <p className="text-sm text-muted-foreground">{appointment.symptoms}</p>
          </div>
        )}

        {/* Actions */}
        {appointment.status === 'Scheduled' && (
          <div className="flex gap-2 pt-2">
            <LoadingButton
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => onReschedule?.(appointment.id)}
            >
              Reschedule
            </LoadingButton>
            <LoadingButton
              variant="destructive"
              size="sm"
              className="flex-1"
              onClick={() => onCancel?.(appointment.id)}
            >
              Cancel
            </LoadingButton>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AppointmentCard;