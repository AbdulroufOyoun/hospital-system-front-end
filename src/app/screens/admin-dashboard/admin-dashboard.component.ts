import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
})
export class AdminDashboardComponent implements OnInit {
  today = new Date();

  // Chart data
  appointmentsData = [45, 52, 38, 61, 55, 48, 65];
  patientsData = [120, 135, 110, 145, 130, 125, 140];
  revenueData = [12000, 15000, 18000, 16000, 20000, 22000, 25000];

  // Statistics
  totalUsers = 1999;
  totalPatients = 1234;
  todayAppointments = 45;
  activeClinics = 12;
  doctors = 888;
  employees = 44;

  // Recent activity data
  recentActivities = [
    {
      type: 'patient',
      action: 'New patient registered',
      name: 'John Doe',
      time: '2 mins ago',
      icon: 'fa-hospital-user',
      color: '#f5576c',
    },
    {
      type: 'appointment',
      action: 'Appointment scheduled',
      name: 'Dr. Smith',
      time: '15 mins ago',
      icon: 'fa-calendar-check',
      color: '#4facfe',
    },
    {
      type: 'user',
      action: 'New user added',
      name: 'Dr. Johnson',
      time: '1 hour ago',
      icon: 'fa-user-plus',
      color: '#667eea',
    },
    {
      type: 'clinic',
      action: 'Clinic updated',
      name: 'Main Clinic',
      time: '2 hours ago',
      icon: 'fa-hospital',
      color: '#43e97b',
    },
  ];

  ngOnInit() {
    // Initialize any data fetching here
  }

  getMaxValue(data: number[]): number {
    return Math.max(...data) * 1.2;
  }

  getBarHeight(value: number, max: number): number {
    return (value / max) * 100;
  }
}
