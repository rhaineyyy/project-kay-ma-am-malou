<template>
  <div class="admin-dashboard">
    <!-- Header -->
    <div class="dashboard-header">
      <div class="header-content">
        <h1>Admin Dashboard</h1>
      </div>
    </div>

    <!-- Statistics Overview -->
    <div class="stats-overview">
      <div class="stat-card total">
        <div class="stat-icon">📊</div>
        <div class="stat-info">
          <h3>{{ stats.totalAppointments }}</h3>
          <p>Total Appointments</p>
        </div>
      </div>

      <div class="stat-card pending">
        <div class="stat-icon">⏳</div>
        <div class="stat-info">
          <h3>{{ stats.pendingAppointments }}</h3>
          <p>Pending Review</p>
        </div>
      </div>

      <div class="stat-card approved">
        <div class="stat-icon">✅</div>
        <div class="stat-info">
          <h3>{{ stats.approvedAppointments }}</h3>
          <p>Approved</p>
        </div>
      </div>

      <div class="stat-card users">
        <div class="stat-icon">👥</div>
        <div class="stat-info">
          <h3>{{ stats.totalUsers }}</h3>
          <p>Registered Users</p>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="dashboard-content">
<!-- Quick Actions -->
<div class="quick-actions-section">
  <h2>⚡ Quick Actions</h2>
  <div class="actions-grid">
    <router-link to="/admin/appointments" class="action-card manage-appointments">
      <div class="action-icon">📋</div>
      <div class="action-content">
        <h3>Manage Appointments</h3>
        <p>Review and manage all citizen appointments</p>
      </div>
    </router-link>

    <router-link to="/admin/users" class="action-card manage-users">
      <div class="action-icon">👥</div>
      <div class="action-content">
        <h3>User Management</h3>
        <p>Manage system users and permissions</p>
      </div>
    </router-link>

    <router-link to="/admin/reports" class="action-card reports">
      <div class="action-icon">📈</div>
      <div class="action-content">
        <h3>Reports & Analytics</h3>
        <p>View system reports and statistics</p>
      </div>
    </router-link>
  </div>
</div>


      <!-- Recent Activity & Pending Appointments -->
      <div class="content-grid">
        <!-- Pending Appointments -->
        <div class="pending-appointments">
          <div class="section-header">
            <h3>🔄 Pending Appointments</h3>
            <router-link to="/admin/appointments" class="view-all">View All →</router-link>
          </div>
          
          <div v-if="pendingAppointments.length === 0" class="no-data">
            <p>No pending appointments</p>
          </div>

          <div v-else class="appointments-list">
            <div 
              v-for="appointment in pendingAppointments" 
              :key="appointment.id" 
              class="appointment-item"
            >
              <div class="appointment-main">
                <strong>{{ appointment.serviceType }}</strong>
                <span class="citizen-name">{{ appointment.citizenName }}</span>
                <span class="appointment-date">{{ formatDate(appointment.date) }} at {{ appointment.timeSlot }}</span>
              </div>
              <div class="appointment-actions">
                <button @click="approveAppointment(appointment.id)" class="btn-approve">Approve</button>
                <button @click="rejectAppointment(appointment.id)" class="btn-reject">Reject</button>
              </div>
            </div>
          </div>
        </div>

        <!-- System Overview -->
        <div class="system-overview">
          <h3>📈 System Overview</h3>
          <div class="overview-stats">
            <div class="overview-item">
              <span class="label">Today's Appointments:</span>
              <span class="value">{{ stats.todayAppointments }}</span>
            </div>
            <div class="overview-item">
              <span class="label">This Week:</span>
              <span class="value">{{ stats.weeklyAppointments }}</span>
            </div>
            <div class="overview-item">
              <span class="label">Completion Rate:</span>
              <span class="value">{{ stats.completionRate }}%</span>
            </div>
            <div class="overview-item">
              <span class="label">Avg. Response Time:</span>
              <span class="value">{{ stats.avgResponseTime }}h</span>
            </div>
          </div>

          <!-- Department Stats -->
          <div class="department-stats">
            <h4>Appointments by Department</h4>
            <div 
              v-for="dept in departmentStats" 
              :key="dept.name"
              class="dept-item"
            >
              <span class="dept-name">{{ dept.name }}</span>
              <span class="dept-count">{{ dept.count }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from "@/services/api";

export default {
  name: 'AdminDashboard',
  data() {
    return {
      stats: {
        totalAppointments: 0,
        pendingAppointments: 0,
        approvedAppointments: 0,
        totalUsers: 0,
        todayAppointments: 0,
        weeklyAppointments: 0,
        completionRate: 0,
        avgResponseTime: 0
      },
      pendingAppointments: [],
      departmentStats: [],
      adminName: 'Administrator'
    };
  },
  async mounted() {
    await this.loadDashboardData();
    this.getAdminName();
  },
  methods: {
    async loadDashboardData() {
      try {
        // In a real app, you would make API calls here
        // For demo purposes, we'll use mock data
        this.stats = {
          totalAppointments: 156,
          pendingAppointments: 12,
          approvedAppointments: 134,
          totalUsers: 89,
          todayAppointments: 8,
          weeklyAppointments: 45,
          completionRate: 86,
          avgResponseTime: 2.5
        };

        this.pendingAppointments = [
          {
            id: 1,
            citizenName: 'Juan Dela Cruz',
            serviceType: 'Business Permit',
            date: '2024-01-15',
            timeSlot: '10:00 AM',
            department: 'Business Permits & Licensing'
          },
          {
            id: 2,
            citizenName: 'Maria Santos',
            serviceType: 'Birth Certificate',
            date: '2024-01-15',
            timeSlot: '02:00 PM',
            department: 'Civil Registry'
          },
          {
            id: 3,
            citizenName: 'Pedro Reyes',
            serviceType: 'Police Clearance',
            date: '2024-01-16',
            timeSlot: '09:00 AM',
            department: 'Police Station'
          }
        ];

        this.departmentStats = [
          { name: 'Civil Registry', count: 45 },
          { name: 'Business Permits', count: 38 },
          { name: 'Treasurer\'s Office', count: 28 },
          { name: 'Engineering Office', count: 22 },
          { name: 'Police Station', count: 15 },
          { name: 'City Health Office', count: 8 }
        ];

      } catch (error) {
        console.error('Failed to load admin dashboard data:', error);
      }
    },

    getAdminName() {
      try {
        const userData = localStorage.getItem('user');
        if (userData) {
          const user = JSON.parse(userData);
          this.adminName = user.fullname || user.name || 'Administrator';
        }
      } catch (error) {
        console.error('Error getting admin name:', error);
      }
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    },

    approveAppointment(appointmentId) {
      if (confirm('Approve this appointment?')) {
        // In real app, call API to approve appointment
        this.pendingAppointments = this.pendingAppointments.filter(apt => apt.id !== appointmentId);
        this.stats.pendingAppointments--;
        this.stats.approvedAppointments++;
        alert('Appointment approved successfully!');
      }
    },

    rejectAppointment(appointmentId) {
      if (confirm('Reject this appointment?')) {
        // In real app, call API to reject appointment
        this.pendingAppointments = this.pendingAppointments.filter(apt => apt.id !== appointmentId);
        this.stats.pendingAppointments--;
        alert('Appointment rejected successfully!');
      }
    },

    logout() {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      this.$router.push('/login');
    }
  }
};
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background: #f8f9fa;
}

.dashboard-header {
  background: linear-gradient(135deg, #1e2636 0%, #3b4c67 100%);
  color: white;
  padding: 1.5rem 0;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.header-content h1 {
  font-size: 1.8rem;
  margin: 0;
}

.admin-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.role-badge {
  background: rgba(255, 255, 255, 0.2);
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
}

.logout-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 0.5rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.stats-overview {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  gap: 1.5rem;
  transition: all 0.3s;
  border-left: 5px solid;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 15px rgba(0,0,0,0.1);
}

.stat-card.total { border-left-color: #667eea; }
.stat-card.pending { border-left-color: #f39c12; }
.stat-card.approved { border-left-color: #2ecc71; }
.stat-card.users { border-left-color: #9b59b6; }

.stat-icon {
  font-size: 2.5rem;
  width: 60px;
  text-align: center;
}

.stat-info h3 {
  font-size: 2.2rem;
  color: #2c3e50;
  margin: 0 0 0.3rem 0;
  font-weight: 700;
}

.stat-info p {
  color: #666;
  margin: 0;
  font-size: 0.9rem;
  font-weight: 500;
}

.dashboard-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem 2rem;
}

.quick-actions-section {
  margin-bottom: 3rem;
}

.quick-actions-section h2 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.action-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  text-decoration: none;
  color: inherit;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  transition: all 0.3s;
  border: 2px solid transparent;
  cursor: pointer;
}

.action-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 15px rgba(0,0,0,0.1);
  text-decoration: none;
  color: inherit;
}

.action-card.manage-appointments:hover {
  border-color: #667eea;
  background: linear-gradient(135deg, #f8f9ff, #fff);
}

.action-card.manage-users:hover {
  border-color: #9b59b6;
  background: linear-gradient(135deg, #f8f9ff, #fff);
}

.action-card.reports:hover {
  border-color: #2ecc71;
  background: linear-gradient(135deg, #f8f9ff, #fff);
  cursor: pointer;
}


.action-icon {
  font-size: 2.5rem;
  width: 60px;
  text-align: center;
}

.action-content h3 {
  color: #2c3e50;
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
}

.action-content p {
  color: #666;
  margin: 0;
  font-size: 0.9rem;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
}

.pending-appointments {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.section-header h3 {
  color: #2c3e50;
  margin: 0;
  font-size: 1.3rem;
}

.view-all {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
}

.view-all:hover {
  text-decoration: underline;
}

.no-data {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.appointments-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.appointment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
  transition: all 0.3s;
}

.appointment-item:hover {
  background: #e9ecef;
}

.appointment-main {
  flex: 1;
}

.appointment-main strong {
  display: block;
  color: #2c3e50;
  margin-bottom: 0.3rem;
}

.citizen-name {
  display: block;
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.2rem;
}

.appointment-date {
  display: block;
  color: #888;
  font-size: 0.8rem;
}

.appointment-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-approve, .btn-reject {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.8rem;
  transition: all 0.3s;
}

.btn-approve {
  background: #2ecc71;
  color: white;
}

.btn-approve:hover {
  background: #27ae60;
}

.btn-reject {
  background: #e74c3c;
  color: white;
}

.btn-reject:hover {
  background: #c0392b;
}

.system-overview {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  height: fit-content;
}

.system-overview h3 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
}

.overview-stats {
  margin-bottom: 2rem;
}

.overview-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.overview-item:last-child {
  border-bottom: none;
}

.overview-item .label {
  color: #666;
  font-size: 0.9rem;
}

.overview-item .value {
  color: #2c3e50;
  font-weight: 600;
}

.department-stats h4 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.dept-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.6rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.dept-item:last-child {
  border-bottom: none;
}

.dept-name {
  color: #555;
  font-size: 0.9rem;
}

.dept-count {
  color: #2c3e50;
  font-weight: 600;
  background: #f8f9fa;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  font-size: 0.8rem;
}

@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    text-align: center;
  }

  .stats-overview {
    grid-template-columns: 1fr;
  }

  .actions-grid {
    grid-template-columns: 1fr;
  }

  .appointment-item {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }

  .appointment-actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>