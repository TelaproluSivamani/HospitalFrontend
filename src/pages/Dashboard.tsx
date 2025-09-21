import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LoadingButton } from '@/components/ui/loading-button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import AppointmentForm from '@/components/AppointmentForm';
import AppointmentCard from '@/components/AppointmentCard';
import { 
  Calendar, 
  CalendarPlus, 
  Users, 
  Bell, 
  Video, 
  LogOut, 
  Heart,
  Activity,
  Clock,
  FileText
} from 'lucide-react';
import type { Appointment } from '@/types/appointment';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      patientName: 'John Doe',
      age: 35,
      gender: 'Male',
      date: '2024-01-15',
      time: '10:00',
      symptoms: 'Annual checkup and blood pressure monitoring',
      type: 'In-Person',
      status: 'Scheduled',
      doctor: 'Dr. Smith'
    },
    {
      id: '2',
      patientName: 'Sarah Johnson',
      age: 28,
      gender: 'Female',
      date: '2024-01-16',
      time: '14:30',
      symptoms: 'Follow-up consultation for recent test results',
      type: 'Virtual',
      status: 'Scheduled',
      doctor: 'Dr. Williams'
    }
  ]);

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
    navigate('/login');
  };

  const handleNewAppointment = (appointmentData: Omit<Appointment, 'id' | 'status'>) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: Date.now().toString(),
      status: 'Scheduled'
    };
    
    setAppointments([...appointments, newAppointment]);
  };

  const handleCancelAppointment = (appointmentId: string) => {
    setAppointments(appointments.map(apt => 
      apt.id === appointmentId 
        ? { ...apt, status: 'Cancelled' as const }
        : apt
    ));
    
    toast({
      title: "Appointment Cancelled",
      description: "The appointment has been cancelled successfully.",
    });
  };

  const handleRescheduleAppointment = (appointmentId: string) => {
    toast({
      title: "Reschedule Feature",
      description: "Rescheduling feature will be available soon.",
    });
  };

  const scheduledAppointments = appointments.filter(apt => apt.status === 'Scheduled');
  const upcomingAppointments = scheduledAppointments.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-background">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">HealthCare+</h1>
                <p className="text-sm text-muted-foreground">Dashboard</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">Welcome back,</p>
                <p className="text-sm text-muted-foreground">{user?.username}</p>
              </div>
              <LoadingButton
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center space-x-2"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </LoadingButton>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Appointments</p>
                  <p className="text-2xl font-bold text-foreground">{appointments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-success/10 rounded-lg">
                  <Clock className="h-6 w-6 text-success" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Upcoming</p>
                  <p className="text-2xl font-bold text-foreground">{scheduledAppointments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Patients</p>
                  <p className="text-2xl font-bold text-foreground">{new Set(appointments.map(a => a.patientName)).size}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Activity className="h-6 w-6 text-secondary" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold text-foreground">24</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage appointments and patient care</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <LoadingButton
                    variant="medical"
                    size="lg"
                    className="h-auto p-6 flex-col space-y-3"
                    onClick={() => setShowAppointmentForm(true)}
                  >
                    <CalendarPlus className="h-8 w-8" />
                    <div className="text-center">
                      <p className="font-semibold">Book Appointment</p>
                      <p className="text-sm opacity-90">Schedule new patient visit</p>
                    </div>
                  </LoadingButton>

                  <LoadingButton
                    variant="secondary"
                    size="lg"
                    className="h-auto p-6 flex-col space-y-3"
                  >
                    <Video className="h-8 w-8" />
                    <div className="text-center">
                      <p className="font-semibold">Virtual Consultation</p>
                      <p className="text-sm opacity-90">Start video call</p>
                    </div>
                  </LoadingButton>

                  <LoadingButton
                    variant="accent"
                    size="lg"
                    className="h-auto p-6 flex-col space-y-3"
                  >
                    <Users className="h-8 w-8" />
                    <div className="text-center">
                      <p className="font-semibold">Patient Records</p>
                      <p className="text-sm opacity-90">View medical history</p>
                    </div>
                  </LoadingButton>

                  <LoadingButton
                    variant="outline"
                    size="lg"
                    className="h-auto p-6 flex-col space-y-3"
                  >
                    <FileText className="h-8 w-8" />
                    <div className="text-center">
                      <p className="font-semibold">Reports</p>
                      <p className="text-sm opacity-90">Generate analytics</p>
                    </div>
                  </LoadingButton>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Appointments */}
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Upcoming Appointments</CardTitle>
                    <CardDescription>Next {upcomingAppointments.length} appointments</CardDescription>
                  </div>
                  <Badge variant="secondary">{scheduledAppointments.length} total</Badge>
                </div>
              </CardHeader>
              <CardContent>
                {upcomingAppointments.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingAppointments.map((appointment) => (
                      <AppointmentCard
                        key={appointment.id}
                        appointment={appointment}
                        onCancel={handleCancelAppointment}
                        onReschedule={handleRescheduleAppointment}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No upcoming appointments</p>
                    <LoadingButton
                      variant="medical"
                      className="mt-4"
                      onClick={() => setShowAppointmentForm(true)}
                    >
                      Book Your First Appointment
                    </LoadingButton>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Reminders */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="h-5 w-5" />
                  <span>Reminders</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                  <p className="text-sm font-medium text-warning">Annual Checkup Due</p>
                  <p className="text-xs text-muted-foreground">Schedule your yearly physical</p>
                </div>
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <p className="text-sm font-medium text-primary">Prescription Refill</p>
                  <p className="text-xs text-muted-foreground">Blood pressure medication</p>
                </div>
                <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                  <p className="text-sm font-medium text-success">Vaccination Update</p>
                  <p className="text-xs text-muted-foreground">Flu shot available</p>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium">Appointment completed</p>
                    <p className="text-xs text-muted-foreground">Dr. Smith - Checkup</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium">Lab results available</p>
                    <p className="text-xs text-muted-foreground">Blood work - Normal</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium">Prescription sent</p>
                    <p className="text-xs text-muted-foreground">To Main St Pharmacy</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Appointment Form Modal */}
      <AppointmentForm
        open={showAppointmentForm}
        onOpenChange={setShowAppointmentForm}
        onSubmit={handleNewAppointment}
      />
    </div>
  );
};

export default Dashboard;