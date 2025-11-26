<template>
  <div class="citizen-dashboard">
    <!-- Welcome Section -->
    <div class="welcome-section">
      <h1>👋 Welcome to City Hall Services!</h1>
      <p>Manage your appointments and access government services</p>
    </div>

    <!-- User ID Input Section -->
    <div class="user-id-section">
      <div class="form-group">
        <label for="userId">Enter Your User ID to Continue:</label>
        <div class="input-group">
          <input
            id="userId"
            v-model="userId"
            type="text"
            placeholder="Enter your user ID"
            class="user-id-input"
          />
          <button @click="loadDashboardData" class="btn btn-primary">
            Load Dashboard
          </button>
        </div>
        <small class="help-text">
          💡 Don't have a User ID? Create your first appointment to get one
        </small>
      </div>
    </div>
    
    <!-- Dashboard Content (Shows only when userId is entered) -->
    <div v-if="userId && hasLoaded">
      <!-- Statistics Cards -->
      <div class="stats-grid">
        <div class="stat-card total">
          <div class="stat-icon">📅</div>
          <div class="stat-info">
            <h3>{{ stats.total }}</h3>
            <p>Total Appointments</p>
          </div>
        </div>

        <div class="stat-card approved">
          <div class="stat-icon">✅</div>
          <div class="stat-info">
            <h3>{{ stats.approved }}</h3>
            <p>Approved</p>
          </div>
        </div>

        <div class="stat-card pending">
          <div class="stat-icon">⏳</div>
          <div class="stat-info">
            <h3>{{ stats.pending }}</h3>
            <p>Pending</p>
          </div>
        </div>

        <div class="stat-card rejected">
          <div class="stat-icon">❌</div>
          <div class="stat-info">
            <h3>{{ stats.rejected }}</h3>
            <p>Cancelled</p>
          </div>
        </div>
      </div>

      <!-- Main Content Grid -->
      <div class="dashboard-grid">
        <!-- Recent Appointments -->
        <div class="recent-section">
          <div class="section-header">
            <h3>🔄 Recent Appointments</h3>
            <router-link to="/appointments" class="view-all">View All →</router-link>
          </div>
          
          <div v-if="recentAppointments.length === 0" class="no-data">
            <div class="no-data-icon">📋</div>
            <p>No appointments booked yet</p>
            <router-link to="/appointments/new" class="btn btn-primary">
              Book Your First Appointment
            </router-link>
          </div>

          <div v-else class="appointments-list">
            <div 
              v-for="appointment in recentAppointments" 
              :key="appointment.id" 
              class="appointment-item"
            >
              <div class="appointment-info">
                <strong>{{ appointment.serviceType }}</strong>
                <span>{{ formatDateTime(appointment.date, appointment.timeSlot) }}</span>
                <small>For: {{ appointment.citizenName }}</small>
              </div>
              <span :class="['status-badge', appointment.status.toLowerCase()]">
                {{ appointment.status }}
              </span>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions">
          <h3>⚡ Quick Actions</h3>
          <div class="actions-grid">
            <router-link to="/appointments/new" class="action-card new-appointment">
              <div class="action-icon">➕</div>
              <div class="action-content">
                <h4>Book New Appointment</h4>
                <p>Schedule a new government service</p>
              </div>
            </router-link>

            <router-link :to="'/appointments'" class="action-card view-appointments">
              <div class="action-icon">📋</div>
              <div class="action-content">
                <h4>View All Appointments</h4>
                <p>See your complete appointment history</p>
              </div>
            </router-link>

            <div class="action-card profile" @click="showProfileInfo">
              <div class="action-icon">👤</div>
              <div class="action-content">
                <h4>Your Profile</h4>
                <p>User ID: {{ userId }}</p>
              </div>
            </div>

            <div class="action-card support" @click="showSupportInfo">
              <div class="action-icon">💬</div>
              <div class="action-content">
                <h4>Get Help</h4>
                <p>Contact support for assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading-overlay">
      <div class="loading-spinner"></div>
      <p>Loading your appointments...</p>
    </div>

    <!-- Instructions (shown when no userId) -->
    <div v-if="!userId" class="instructions-section">
      <div class="instructions-grid">
        <div class="instruction-card">
          <div class="instruction-icon">1️⃣</div>
          <h4>Get Started</h4>
          <p>Create your first appointment to receive a User ID</p>
          <router-link to="/appointments/new" class="btn btn-primary">
            Create Appointment
          </router-link>
        </div>
        
        <div class="instruction-card">
          <div class="instruction-icon">2️⃣</div>
          <h4>Save Your ID</h4>
          <p>Keep your User ID safe to access your appointments later</p>
        </div>
        
        <div class="instruction-card">
          <div class="instruction-icon">3️⃣</div>
          <h4>Manage</h4>
          <p>View, edit, or cancel appointments anytime</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import appointmentService from '@/services/appointmentService';

export default {
  name: 'CitizenDashboard',
  data() {
    return {
      appointments: [],
      stats: {
        total: 0,
        approved: 0,
        pending: 0,
        rejected: 0
      },
      userId: '',
      loading: false,
      hasLoaded: false
    };
  },
  computed: {
    recentAppointments() {
      return this.appointments.slice(0, 5);
    }
  },
  methods: {
    async loadDashboardData() {
      if (!this.userId.trim()) {
        alert('Please enter your User ID');
        return;
      }

      this.loading = true;
      try {
        this.appointments = await appointmentService.getAppointments(this.userId);
        this.calculateStats();
        this.hasLoaded = true;
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
        alert('Error loading appointments. Please check your User ID and try again.');
        this.appointments = [];
        this.calculateStats();
      } finally {
        this.loading = false;
      }
    },
    
    calculateStats() {
      this.stats.total = this.appointments.length;
      this.stats.approved = this.appointments.filter(a => 
        a.status === 'approved' || a.status === 'confirmed'
      ).length;
      this.stats.pending = this.appointments.filter(a => 
        a.status === 'pending'
      ).length;
      this.stats.rejected = this.appointments.filter(a => 
        a.status === 'rejected' || a.status === 'cancelled'
      ).length;
    },
    
    formatDateTime(date, time) {
      const d = new Date(date);
      const dateStr = d.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
      return `${dateStr} at ${time}`;
    },
    
    showProfileInfo() {
      alert(`Your User ID: ${this.userId}\n\nKeep this ID safe to access your appointments.`);
    },
    
    showSupportInfo() {
      alert('For support:\n📞 Call: (02) 123-4567\n📧 Email: support@cityhall.gov.ph\n🏢 Visit: City Hall Main Office');
    }
  }
};
</script>

<style scoped>
.citizen-dashboard {
  padding: 0;
}

.welcome-section {
  background: linear-gradient(135deg, #171d37 0%, #15215b 100%);
  color: white;
  padding: 2rem;
  border-radius: 15px;
  margin-bottom: 2rem;
  text-align: center;
}

.welcome-section h1 {
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.welcome-section p {
  font-size: 1.1rem;
  opacity: 0.9;
}

.user-id-section {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
  border-left: 4px solid #2ecc71;
}

.user-id-section .form-group {
  margin-bottom: 0;
}

.user-id-section label {
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 0.8rem;
  display: block;
  font-size: 1.1rem;
}

.input-group {
  display: flex;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.user-id-input {
  flex: 1;
  padding: 0.8rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  min-width: 250px;
}

.user-id-input:focus {
  outline: none;
  border-color: #667eea;
}

.help-text {
  color: #666;
  font-size: 0.9rem;
}

.instructions-section {
  margin-top: 2rem;
}

.instructions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}

.instruction-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  text-align: center;
  transition: transform 0.3s ease;
}

.instruction-card:hover {
  transform: translateY(-5px);
}

.instruction-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.instruction-card h4 {
  color: #2c3e50;
  margin-bottom: 0.8rem;
  font-size: 1.2rem;
}

.instruction-card p {
  color: #666;
  margin-bottom: 1.5rem;
  line-height: 1.5;
}

.loading-overlay {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  margin: 2rem 0;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Rest of your existing styles remain mostly the same */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  gap: 1.5rem;
  transition: all 0.3s ease;
  border-left: 5px solid;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.stat-card.total { 
  border-left-color: #667eea; 
  background: linear-gradient(135deg, #fff, #f8f9ff);
}

.stat-card.approved { 
  border-left-color: #2ecc71; 
  background: linear-gradient(135deg, #fff, #f0fff4);
}

.stat-card.pending { 
  border-left-color: #f39c12; 
  background: linear-gradient(135deg, #fff, #fffaf0);
}

.stat-card.rejected { 
  border-left-color: #e74c3c; 
  background: linear-gradient(135deg, #fff, #fff5f5);
}

.stat-icon {
  font-size: 3rem;
  width: 60px;
  text-align: center;
}

.stat-info h3 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin: 0 0 0.3rem 0;
  font-weight: 700;
}

.stat-info p {
  color: #666;
  margin: 0;
  font-size: 1rem;
  font-weight: 500;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
}

.recent-section {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.section-header h3 {
  color: #2c3e50;
  font-size: 1.5rem;
  margin: 0;
}

.view-all {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}

.view-all:hover {
  color: #764ba2;
  transform: translateX(3px);
}

.no-data {
  text-align: center;
  padding: 3rem 2rem;
  color: #666;
}

.no-data-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.no-data p {
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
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
  padding: 1.2rem;
  background: #f8f9fa;
  border-radius: 10px;
  transition: all 0.3s;
}

.appointment-item:hover {
  background: #e9ecef;
  transform: translateX(5px);
}

.appointment-info {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
}

.appointment-info strong {
  color: #2c3e50;
  font-size: 1rem;
}

.appointment-info span {
  color: #666;
  font-size: 0.9rem;
}

.appointment-info small {
  color: #888;
  font-size: 0.8rem;
}

.status-badge {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
}

.status-badge.pending {
  background-color: #fff3cd;
  color: #856404;
}

.status-badge.approved,
.status-badge.confirmed {
  background-color: #d4edda;
  color: #155724;
}

.status-badge.rejected,
.status-badge.cancelled {
  background-color: #f8d7da;
  color: #721c24;
}

.quick-actions {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  height: fit-content;
}

.quick-actions h3 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.actions-grid {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.action-card {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s;
  border: 2px solid transparent;
  cursor: pointer;
}

.action-card:hover {
  transform: translateY(-3px);
  text-decoration: none;
  color: inherit;
}

.action-card.new-appointment:hover {
  background: linear-gradient(135deg, #1c2654, #7a09eb);
  color: white;
  border-color: #667eea;
}

.action-card.view-appointments:hover {
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  color: white;
  border-color: #2ecc71;
}

.action-card.profile:hover {
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
  border-color: #3498db;
}

.action-card.support:hover {
  background: linear-gradient(135deg, #9b59b6, #8e44ad);
  color: white;
  border-color: #9b59b6;
}

.action-icon {
  font-size: 2rem;
  width: 50px;
  text-align: center;
}

.action-content h4 {
  margin: 0 0 0.3rem 0;
  font-size: 1.1rem;
}

.action-content p {
  margin: 0;
  font-size: 0.9rem;
  opacity: 0.8;
}

.btn {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 8px;
  text-decoration: none;
  display: inline-block;
  font-weight: bold;
  transition: all 0.3s;
  cursor: pointer;
  text-align: center;
}

.btn-primary {
  background: linear-gradient(135deg, #192042, #224371);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

@media (max-width: 1024px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .welcome-section {
    padding: 1.5rem;
  }

  .welcome-section h1 {
    font-size: 1.8rem;
  }

  .input-group {
    flex-direction: column;
  }

  .user-id-input {
    min-width: auto;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .stat-card {
    padding: 1.5rem;
  }

  .instructions-grid {
    grid-template-columns: 1fr;
  }

  .recent-section,
  .quick-actions {
    padding: 1.5rem;
  }

  .section-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
}
</style>