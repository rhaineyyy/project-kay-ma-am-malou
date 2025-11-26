<template>
  <div class="admin-appointments">
    <!-- Header Section -->
    <div class="header-section">
      <div class="header-content">
        <button @click="goToDashboard" class="back-btn">
          <span class="back-icon">←</span>
          Back to Dashboard
        </button>
        <div class="header-text">
          <h1 class="header-title">📋 Appointment Management</h1>
          <p class="header-subtitle">Manage and monitor all citizen appointment requests</p>
        </div>
        <div class="header-actions">
          <button @click="loadAppointments" class="refresh-btn" title="Refresh">
            🔄 Refresh
          </button>
        </div>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="stats-cards">
      <div class="stat-card total">
        <div class="stat-icon">📊</div>
        <div class="stat-content">
          <h3>{{ statistics.total }}</h3>
          <p>Total Appointments</p>
        </div>
      </div>

      <div class="stat-card pending">
        <div class="stat-icon">⏳</div>
        <div class="stat-content">
          <h3>{{ statistics.pending }}</h3>
          <p>Pending Review</p>
        </div>
      </div>

      <div class="stat-card approved">
        <div class="stat-icon">✅</div>
        <div class="stat-content">
          <h3>{{ statistics.approved }}</h3>
          <p>Approved</p>
        </div>
      </div>

      <div class="stat-card completed">
        <div class="stat-icon">🎯</div>
        <div class="stat-content">
          <h3>{{ statistics.completed }}</h3>
          <p>Completed</p>
        </div>
      </div>

      <div class="stat-card rejected">
        <div class="stat-icon">❌</div>
        <div class="stat-content">
          <h3>{{ statistics.rejected }}</h3>
          <p>Rejected</p>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
      <!-- Content Header -->
      <div class="content-header">
        <h2 class="content-title">Appointment Requests</h2>
        <div class="content-actions">
          <div class="search-box">
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="Search appointments..."
              class="search-input"
            >
            <span class="search-icon">🔍</span>
          </div>
          <div class="filter-buttons">
            <button 
              :class="['filter-btn', { active: statusFilter === 'all' }]"
              @click="statusFilter = 'all'"
            >
              All
            </button>
            <button 
              :class="['filter-btn', { active: statusFilter === 'pending' }]"
              @click="statusFilter = 'pending'"
            >
              Pending
            </button>
            <button 
              :class="['filter-btn', { active: statusFilter === 'approved' }]"
              @click="statusFilter = 'approved'"
            >
              Approved
            </button>
          </div>
        </div>
      </div>

      <!-- Appointments Table -->
      <div class="table-container">
        <div v-if="loading" class="loading-container">
          <div class="loading-spinner"></div>
          <p class="loading-text">Loading appointments...</p>
        </div>

        <div v-else-if="filteredAppointments.length === 0" class="empty-container">
          <div class="empty-icon">📋</div>
          <h3 class="empty-title">No appointments found</h3>
          <p class="empty-description">
            {{ searchQuery || statusFilter !== 'all' ? 'Try adjusting your search or filters' : 'No appointments have been created yet' }}
          </p>
          <button v-if="searchQuery || statusFilter !== 'all'" @click="clearFilters" class="clear-filters-btn">
            Clear Filters
          </button>
        </div>

        <div v-else class="table-wrapper">
          <table class="appointments-table">
            <thead>
              <tr>
                <th class="column-citizen">Citizen</th>
                <th class="column-service">Service Type</th>
                <th class="column-department">Department</th>
                <th class="column-date">Date & Time</th>
                <th class="column-status">Status</th>
                <th class="column-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="appointment in filteredAppointments" 
                :key="appointment.id"
                class="appointment-row"
                @click="viewDetails(appointment)"
              >
                <td class="citizen-cell">
                  <div class="citizen-avatar">
                    {{ getInitials(appointment.citizenName) }}
                  </div>
                  <div class="citizen-info">
                    <strong class="citizen-name">{{ appointment.citizenName }}</strong>
                    <span class="citizen-contact">{{ appointment.contactNumber }}</span>
                  </div>
                </td>
                <td class="service-cell">
                  <div class="service-info">
                    <span class="service-name">{{ appointment.serviceType }}</span>
                    <span class="appointment-id">#{{ appointment.id.slice(-8) }}</span>
                  </div>
                </td>
                <td class="department-cell">
                  <span class="department-tag">{{ appointment.department }}</span>
                </td>
                <td class="datetime-cell">
                  <div class="date-info">
                    <strong class="date-main">{{ formatDate(appointment.date) }}</strong>
                    <span class="time-slot">{{ appointment.timeSlot }}</span>
                  </div>
                </td>
                <td class="status-cell">
                  <span :class="['status-indicator', appointment.status]">
                    <span class="status-dot"></span>
                    {{ formatStatus(appointment.status) }}
                  </span>
                </td>
                <td class="actions-cell">
                  <div class="action-buttons" @click.stop>
                    <button 
                      v-if="appointment.status === 'pending'"
                      @click="approveAppointment(appointment.id)"
                      class="action-btn approve-btn"
                      title="Approve Appointment"
                    >
                      <span class="btn-icon">✓</span>
                      <span class="btn-text">Approve</span>
                    </button>
                    <button 
                      v-if="appointment.status === 'pending'"
                      @click="rejectAppointment(appointment.id)"
                      class="action-btn reject-btn"
                      title="Reject Appointment"
                    >
                      <span class="btn-icon">✕</span>
                      <span class="btn-text">Reject</span>
                    </button>
                    <button 
                      v-if="appointment.status === 'approved'"
                      @click="completeAppointment(appointment.id)"
                      class="action-btn complete-btn"
                      title="Mark as Completed"
                    >
                      <span class="btn-icon">✓</span>
                      <span class="btn-text">Complete</span>
                    </button>
                    <button 
                      @click="viewDetails(appointment)"
                      class="action-btn view-btn"
                      title="View Details"
                    >
                      <span class="btn-icon">👁️</span>
                      <span class="btn-text">View</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Appointment Details Modal -->
    <div v-if="selectedAppointment" class="modal-overlay" @click="closeModal">
      <div class="modal-container" @click.stop>
        <div class="modal-header">
          <div class="modal-title-section">
            <h2 class="modal-title">
              <span class="modal-icon">📄</span>
              Appointment Details
            </h2>
            <span class="appointment-id">#{{ selectedAppointment.id }}</span>
          </div>
          <button @click="closeModal" class="modal-close-btn">
            <span class="close-icon">×</span>
          </button>
        </div>

        <div class="modal-body">
          <div class="details-sections">
            <!-- Citizen Information -->
            <div class="details-section">
              <h3 class="section-title">👤 Citizen Information</h3>
              <div class="details-grid">
                <div class="detail-item">
                  <label class="detail-label">Full Name</label>
                  <span class="detail-value">{{ selectedAppointment.citizenName }}</span>
                </div>
                <div class="detail-item">
                  <label class="detail-label">Contact Number</label>
                  <span class="detail-value">{{ selectedAppointment.contactNumber }}</span>
                </div>
                <div class="detail-item full-width">
                  <label class="detail-label">Address</label>
                  <span class="detail-value">{{ selectedAppointment.address || 'Not provided' }}</span>
                </div>
              </div>
            </div>

            <!-- Appointment Details -->
            <div class="details-section">
              <h3 class="section-title">📅 Appointment Details</h3>
              <div class="details-grid">
                <div class="detail-item">
                  <label class="detail-label">Service Type</label>
                  <span class="detail-value">{{ selectedAppointment.serviceType }}</span>
                </div>
                <div class="detail-item">
                  <label class="detail-label">Department</label>
                  <span class="detail-value department-badge">{{ selectedAppointment.department }}</span>
                </div>
                <div class="detail-item">
                  <label class="detail-label">Appointment Date</label>
                  <span class="detail-value">{{ formatDetailedDate(selectedAppointment.date) }}</span>
                </div>
                <div class="detail-item">
                  <label class="detail-label">Time Slot</label>
                  <span class="detail-value time-badge">{{ selectedAppointment.timeSlot }}</span>
                </div>
              </div>
            </div>

            <!-- Additional Information -->
            <div class="details-section">
              <h3 class="section-title">📝 Additional Information</h3>
              <div class="details-grid">
                <div class="detail-item full-width">
                  <label class="detail-label">Purpose of Visit</label>
                  <p class="detail-value purpose-text">{{ selectedAppointment.purpose || 'No specific purpose provided' }}</p>
                </div>
                <div class="detail-item">
                  <label class="detail-label">Current Status</label>
                  <span :class="['status-badge', selectedAppointment.status]">
                    {{ formatStatus(selectedAppointment.status) }}
                  </span>
                </div>
                <div class="detail-item">
                  <label class="detail-label">User ID</label>
                  <span class="detail-value user-id">{{ selectedAppointment.user_id }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <div class="footer-actions">
            <button @click="closeModal" class="btn btn-secondary">
              Close Details
            </button>
            <div class="action-buttons-group">
              <button 
                v-if="selectedAppointment.status === 'pending'"
                @click="approveAppointment(selectedAppointment.id)"
                class="btn btn-success"
              >
                <span class="btn-icon">✓</span>
                Approve Appointment
              </button>
              <button 
                v-if="selectedAppointment.status === 'pending'"
                @click="rejectAppointment(selectedAppointment.id)"
                class="btn btn-danger"
              >
                <span class="btn-icon">✕</span>
                Reject Appointment
              </button>
              <button 
                v-if="selectedAppointment.status === 'approved'"
                @click="completeAppointment(selectedAppointment.id)"
                class="btn btn-primary"
              >
                <span class="btn-icon">✓</span>
                Mark as Completed
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import adminAppointmentService from '@/services/adminAppointmentService';

export default {
  name: 'AdminAppointments',
  data() {
    return {
      appointments: [],
      loading: true,
      selectedAppointment: null,
      searchQuery: '',
      statusFilter: 'all',
      statistics: {
        total: 0,
        pending: 0,
        approved: 0,
        completed: 0,
        rejected: 0
      }
    };
  },
  computed: {
    filteredAppointments() {
      let filtered = this.appointments;

      // Filter by search query
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        filtered = filtered.filter(appointment => 
          appointment.citizenName.toLowerCase().includes(query) ||
          appointment.serviceType.toLowerCase().includes(query) ||
          appointment.department.toLowerCase().includes(query) ||
          appointment.contactNumber.includes(query)
        );
      }

      // Filter by status
      if (this.statusFilter !== 'all') {
        filtered = filtered.filter(appointment => appointment.status === this.statusFilter);
      }

      return filtered;
    }
  },
  async mounted() {
    await this.loadAppointments();
  },
  methods: {
    goToDashboard() {
      this.$router.push('/admin/dashboard');
    },

    async loadAppointments() {
      try {
        this.loading = true;
        this.appointments = await adminAppointmentService.getAllAppointments();
        this.updateStatistics();
      } catch (error) {
        console.error('Failed to load appointments:', error);
        alert('Failed to load appointments. Please try again.\nError: ' + error.message);
      } finally {
        this.loading = false;
      }
    },

    updateStatistics() {
      this.statistics.total = this.appointments.length;
      this.statistics.pending = this.appointments.filter(a => a.status === 'pending').length;
      this.statistics.approved = this.appointments.filter(a => a.status === 'approved').length;
      this.statistics.completed = this.appointments.filter(a => a.status === 'completed').length;
      this.statistics.rejected = this.appointments.filter(a => a.status === 'rejected').length;
    },

    getInitials(name) {
      return name.split(' ').map(n => n[0]).join('').toUpperCase();
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    },

    formatDetailedDate(date) {
      return new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    },

    formatStatus(status) {
      const statusMap = {
        'pending': 'Pending Review',
        'approved': 'Approved',
        'completed': 'Completed',
        'rejected': 'Rejected'
      };
      return statusMap[status] || status;
    },

    viewDetails(appointment) {
      this.selectedAppointment = { ...appointment };
    },

    closeModal() {
      this.selectedAppointment = null;
    },

    clearFilters() {
      this.searchQuery = '';
      this.statusFilter = 'all';
    },

    async approveAppointment(id) {
      if (!confirm('Are you sure you want to APPROVE this appointment?')) return;
      
      try {
        await adminAppointmentService.approveAppointment(id);
        await this.loadAppointments();
        alert('✅ Appointment approved successfully!');
        this.closeModal();
      } catch (error) {
        alert('❌ Failed to approve appointment: ' + error.message);
      }
    },

    async rejectAppointment(id) {
      const reason = prompt('Please enter reason for rejection:');
      if (reason === null) return;
      
      try {
        await adminAppointmentService.rejectAppointment(id, reason);
        await this.loadAppointments();
        alert('✅ Appointment rejected successfully!');
        this.closeModal();
      } catch (error) {
        alert('❌ Failed to reject appointment: ' + error.message);
      }
    },

    async completeAppointment(id) {
      if (!confirm('Mark this appointment as COMPLETED?')) return;
      
      try {
        await adminAppointmentService.completeAppointment(id);
        await this.loadAppointments();
        alert('✅ Appointment marked as completed!');
        this.closeModal();
      } catch (error) {
        alert('❌ Failed to complete appointment: ' + error.message);
      }
    }
  }
};
</script>

<style scoped>
/* Modern CSS Styles with Beautiful Design */
.admin-appointments {
  min-height: 100vh;
  background: linear-gradient(135deg, #1f274d 0%, #2d2c68 100%);
  padding: 0;
}

/* Header Section */
.header-section {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 2rem 0;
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

.back-btn {
  background: linear-gradient(135deg, #283578, #1f1d7c);
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.back-btn:hover {
  transform: translateX(-5px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.header-text {
  flex: 1;
  text-align: center;
}

.header-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin: 0;
  background: linear-gradient(135deg, #2c3e50, #0f2ba5);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header-subtitle {
  color: #666;
  font-size: 1.1rem;
  margin: 0.5rem 0 0 0;
}

.refresh-btn {
  background: #2ecc71;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.refresh-btn:hover {
  background: #27ae60;
  transform: scale(1.05);
}

/* Statistics Cards */
.stats-cards {
  max-width: 1200px;
  margin: -2rem auto 2rem;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  position: relative;
  z-index: 2;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s ease;
  border-left: 4px solid;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
}

.stat-card.total { border-left-color: #667eea; }
.stat-card.pending { border-left-color: #f39c12; }
.stat-card.approved { border-left-color: #2ecc71; }
.stat-card.completed { border-left-color: #3498db; }
.stat-card.rejected { border-left-color: #e74c3c; }

.stat-icon {
  font-size: 2.5rem;
  width: 60px;
  text-align: center;
}

.stat-content h3 {
  font-size: 2rem;
  font-weight: 700;
  color: #2c3e50;
  margin: 0;
  line-height: 1;
}

.stat-content p {
  color: #666;
  margin: 0.3rem 0 0 0;
  font-size: 0.9rem;
}


/* Main Content */
.main-content {
  background: #f8f9fa;
  min-height: calc(100vh - 300px);
  padding: 2rem 0;
}

.content-header {
  max-width: 1200px;
  margin: 0 auto 2rem;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.content-title {
  font-size: 1.8rem;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
}

.content-actions {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}

.search-box {
  position: relative;
}

.search-input {
  padding: 0.8rem 1rem 0.8rem 2.5rem;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 0.9rem;
  width: 250px;
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-icon {
  position: absolute;
  left: 0.8rem;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
}

.filter-buttons {
  display: flex;
  gap: 0.5rem;
}

.filter-btn {
  padding: 0.6rem 1.2rem;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
}

.filter-btn.active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.filter-btn:hover:not(.active) {
  border-color: #667eea;
}

/* Table Container */
.table-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.loading-container,
.empty-container {
  background: white;
  border-radius: 15px;
  padding: 3rem;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-text {
  color: #666;
  font-size: 1.1rem;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-title {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.empty-description {
  color: #666;
  margin-bottom: 1.5rem;
}

.clear-filters-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.7rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
}

/* Table Styles */
.table-wrapper {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.appointments-table {
  width: 100%;
  border-collapse: collapse;
}

.appointments-table th {
  background: #f8f9fa;
  padding: 1.2rem 1rem;
  text-align: left;
  font-weight: 600;
  color: #2c3e50;
  border-bottom: 2px solid #e9ecef;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.appointments-table td {
  padding: 1.2rem 1rem;
  border-bottom: 1px solid #f0f0f0;
  vertical-align: middle;
}

.appointment-row {
  transition: all 0.3s ease;
  cursor: pointer;
}

.appointment-row:hover {
  background: #f8f9ff;
  transform: scale(1.01);
}

/* Table Cells */
.citizen-cell {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.citizen-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 0.8rem;
}

.citizen-name {
  color: #2c3e50;
  font-weight: 600;
  display: block;
}

.citizen-contact {
  color: #666;
  font-size: 0.8rem;
  display: block;
  margin-top: 0.2rem;
}

.service-name {
  color: #2c3e50;
  font-weight: 500;
  display: block;
}

.appointment-id {
  color: #999;
  font-size: 0.7rem;
  display: block;
  margin-top: 0.2rem;
}

.department-tag {
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.date-main {
  color: #2c3e50;
  font-weight: 600;
  display: block;
}

.time-slot {
  color: #666;
  font-size: 0.8rem;
  display: block;
  margin-top: 0.2rem;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.5rem 0.8rem;
  border-radius: 20px;
  width: fit-content;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.status-indicator.pending {
  background: #fff3cd;
  color: #856404;
}

.status-indicator.pending .status-dot {
  background: #f39c12;
}

.status-indicator.approved {
  background: #d4edda;
  color: #155724;
}

.status-indicator.approved .status-dot {
  background: #2ecc71;
}

.status-indicator.completed {
  background: #d1ecf1;
  color: #0c5460;
}

.status-indicator.completed .status-dot {
  background: #3498db;
}

.status-indicator.rejected {
  background: #f8d7da;
  color: #721c24;
}

.status-indicator.rejected .status-dot {
  background: #e74c3c;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 0.5rem;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.5rem 0.8rem;
  border: none;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.approve-btn {
  background: #d4edda;
  color: #155724;
}

.approve-btn:hover {
  background: #c3e6cb;
  transform: scale(1.05);
}

.reject-btn {
  background: #f8d7da;
  color: #721c24;
}

.reject-btn:hover {
  background: #f1b0b7;
  transform: scale(1.05);
}

.complete-btn {
  background: #d1ecf1;
  color: #0c5460;
}

.complete-btn:hover {
  background: #bee5eb;
  transform: scale(1.05);
}

.view-btn {
  background: #e2e3e5;
  color: #383d41;
}

.view-btn:hover {
  background: #d6d8db;
  transform: scale(1.05);
}

.btn-icon {
  font-size: 0.9rem;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
  backdrop-filter: blur(5px);
}

.modal-container {
  background: white;
  border-radius: 20px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 2rem 2rem 1rem;
  border-bottom: 1px solid #e9ecef;
}

.modal-title-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.modal-icon {
  font-size: 1.8rem;
}

.appointment-id {
  background: #f8f9fa;
  color: #666;
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-family: monospace;
}

.modal-close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #666;
  padding: 0.5rem;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.modal-close-btn:hover {
  background: #f8f9fa;
  color: #333;
}

.modal-body {
  padding: 1rem 2rem;
}

.details-sections {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.details-section {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.detail-item.full-width {
  grid-column: 1 / -1;
}

.detail-label {
  font-weight: 600;
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.3rem;
  display: block;
}

.detail-value {
  color: #2c3e50;
  font-size: 1rem;
}

.department-badge {
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

.time-badge {
  background: #fff3cd;
  color: #856404;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

.purpose-text {
  line-height: 1.5;
  margin: 0;
}

.user-id {
  font-family: monospace;
  background: #f8f9fa;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

.status-badge {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-badge.pending {
  background: #fff3cd;
  color: #856404;
}

.status-badge.approved {
  background: #d4edda;
  color: #155724;
}

.status-badge.completed {
  background: #d1ecf1;
  color: #0c5460;
}

.status-badge.rejected {
  background: #f8d7da;
  color: #721c24;
}

.modal-footer {
  padding: 1.5rem 2rem;
  border-top: 1px solid #e9ecef;
}

.footer-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.action-buttons-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
  transform: translateY(-2px);
}

.btn-success {
  background: #28a745;
  color: white;
}

.btn-success:hover {
  background: #218838;
  transform: translateY(-2px);
}

.btn-danger {
  background: #dc3545;
  color: white;
}

.btn-danger:hover {
  background: #c82333;
  transform: translateY(-2px);
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-primary:hover {
  background: #0056b3;
  transform: translateY(-2px);
}

/* Responsive Design */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    text-align: center;
  }

  .stats-cards {
    grid-template-columns: 1fr;
    margin-top: 1rem;
  }

  .content-header {
    flex-direction: column;
    align-items: stretch;
  }

  .content-actions {
    justify-content: center;
  }

  .search-input {
    width: 100%;
  }

  .details-grid {
    grid-template-columns: 1fr;
  }

  .footer-actions {
    flex-direction: column;
  }

  .action-buttons-group {
    justify-content: center;
  }

  .action-buttons {
    flex-wrap: wrap;
    justify-content: center;
  }

  .appointments-table {
    font-size: 0.8rem;
  }

  .citizen-cell {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
}

@media (max-width: 480px) {
  .header-title {
    font-size: 2rem;
  }

  .modal-container {
    margin: 1rem;
    padding: 0;
  }

  .modal-header,
  .modal-body,
  .modal-footer {
    padding: 1rem;
  }
}
</style>