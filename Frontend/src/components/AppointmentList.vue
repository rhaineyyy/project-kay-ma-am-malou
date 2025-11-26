<template>
  <div class="appointment-list">
    <!-- Header -->
    <div class="header">
      <h2>📋 My Appointments</h2>
      <router-link to="/appointments/new" class="btn btn-primary">
        + New Appointment
      </router-link>
    </div>

    <!-- User ID Input - SIMPLE AUTH -->
    <div class="user-id-section">
      <div class="form-group">
        <label for="userId">Enter Your User ID:</label>
        <input
          id="userId"
          v-model="userId"
          type="text"
          placeholder="Enter your user ID"
          class="user-id-input"
        />
        <button @click="fetchAppointments" class="btn btn-primary">
          Load Appointments
        </button>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Loading appointments...</p>
    </div>
    
    <!-- Error State -->
    <div v-else-if="error" class="error-box">
      <p>{{ error }}</p>
      <button @click="fetchAppointments" class="btn btn-primary">Retry</button>
    </div>

    <!-- No Appointments -->
    <div v-else-if="appointments.length === 0 && userId" class="no-appointments">
      <div class="empty-icon">📅</div>
      <h3>No appointments yet</h3>
      <p>Book your first city hall appointment to get started</p>
      <router-link to="/appointments/new" class="btn btn-primary">
        Book Appointment
      </router-link>
    </div>

    <!-- Appointments List -->
    <div v-else-if="appointments.length > 0" class="appointments-container">
      <!-- Filter Tabs -->
      <div class="filter-tabs">
        <button 
          :class="['tab', {active: filter === 'all'}]"
          @click="filter = 'all'"
        >
          All ({{ appointments.length }})
        </button>
        <button 
          :class="['tab', {active: filter === 'pending'}]"
          @click="filter = 'pending'"
        >
          Pending ({{ countByStatus('pending') }})
        </button>
        <button 
          :class="['tab', {active: filter === 'confirmed'}]"
          @click="filter = 'confirmed'"
        >
          Confirmed ({{ countByStatus('confirmed') }})
        </button>
        <button 
          :class="['tab', {active: filter === 'completed'}]"
          @click="filter = 'completed'"
        >
          Completed ({{ countByStatus('completed') }})
        </button>
      </div>

      <!-- Appointments Grid -->
      <div class="appointments-grid">
        <div 
          v-for="appointment in filteredAppointments" 
          :key="appointment.id" 
          class="appointment-card"
        >
          <div class="card-header">
            <div class="appointment-number">
              Appointment #{{ appointment.id.slice(0, 8) }}
            </div>
            <span :class="['status-badge', appointment.status]">
              {{ appointment.status.toUpperCase() }}
            </span>
          </div>

          <div class="card-body">
            <div class="info-row">
              <span class="label">👤 Citizen Name:</span>
              <span class="value">{{ appointment.citizenName }}</span>
            </div>

            <div class="info-row">
              <span class="label">📞 Contact:</span>
              <span class="value">{{ appointment.contactNumber }}</span>
            </div>

            <div class="info-row">
              <span class="label">🏢 Department:</span>
              <span class="value">{{ appointment.department }}</span>
            </div>

            <div class="info-row">
              <span class="label">📋 Service Type:</span>
              <span class="value">{{ appointment.serviceType }}</span>
            </div>

            <div class="info-row">
              <span class="label">📅 Date:</span>
              <span class="value">{{ formatDate(appointment.date) }}</span>
            </div>

            <div class="info-row">
              <span class="label">⏰ Time:</span>
              <span class="value">{{ appointment.timeSlot }}</span>
            </div>

            <div class="info-row">
              <span class="label">📝 Purpose:</span>
              <span class="value">{{ appointment.purpose || 'N/A' }}</span>
            </div>
          </div>

          <div class="card-footer">
            <button @click="viewDetails(appointment)" class="btn-action btn-view">
              👁️ View
            </button>
            <button 
              v-if="appointment.status === 'pending'"
              @click="editAppointment(appointment.id)" 
              class="btn-action btn-edit"
            >
              ✏️ Edit
            </button>
            <button 
              v-if="appointment.status === 'pending' || appointment.status === 'confirmed'"
              @click="cancelAppointment(appointment.id)" 
              class="btn-action btn-cancel"
            >
              ❌ Cancel
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Instructions -->
    <div v-else class="instructions">
      <div class="instruction-icon">👆</div>
      <h3>Enter your User ID above to view appointments</h3>
      <p>If you don't have a User ID, create a new appointment first</p>
    </div>

    <!-- View Modal -->
    <div v-if="selectedAppointment" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <h3>Appointment Details</h3>
        <div class="modal-row"><strong>ID:</strong> {{ selectedAppointment.id }}</div>
        <div class="modal-row"><strong>Citizen Name:</strong> {{ selectedAppointment.citizenName }}</div>
        <div class="modal-row"><strong>Contact:</strong> {{ selectedAppointment.contactNumber }}</div>
        <div class="modal-row"><strong>Address:</strong> {{ selectedAppointment.address || 'N/A' }}</div>
        <div class="modal-row"><strong>Department:</strong> {{ selectedAppointment.department }}</div>
        <div class="modal-row"><strong>Service:</strong> {{ selectedAppointment.serviceType }}</div>
        <div class="modal-row"><strong>Date:</strong> {{ formatDate(selectedAppointment.date) }}</div>
        <div class="modal-row"><strong>Time:</strong> {{ selectedAppointment.timeSlot }}</div>
        <div class="modal-row"><strong>Purpose:</strong> {{ selectedAppointment.purpose || 'N/A' }}</div>
        <div class="modal-row"><strong>Status:</strong> {{ selectedAppointment.status.toUpperCase() }}</div>
        <div class="modal-footer">
          <button @click="closeModal" class="btn btn-primary">Close</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import appointmentService from '@/services/appointmentService';

export default {
  name: 'AppointmentList',
  data() {
    return {
      appointments: [],
      loading: false,
      error: null,
      filter: 'all',
      selectedAppointment: null,
      userId: ''  // Simple user ID input
    };
  },
  computed: {
    filteredAppointments() {
      if (this.filter === 'all') return this.appointments;
      return this.appointments.filter(a => a.status === this.filter);
    }
  },
  methods: {
    async fetchAppointments() {
      if (!this.userId) {
        this.error = 'Please enter your User ID';
        return;
      }

      try {
        this.loading = true;
        this.error = null;
        this.appointments = await appointmentService.getAppointments(this.userId);
      } catch (error) {
        this.error = error.message || 'Failed to load appointments. Please check your User ID.';
        console.error('Error:', error);
      } finally {
        this.loading = false;
      }
    },
    
    countByStatus(status) {
      return this.appointments.filter(a => a.status === status).length;
    },
    
    formatDate(date) {
      return new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    },
    
    viewDetails(appointment) {
      this.selectedAppointment = appointment;
    },
    
    closeModal() {
      this.selectedAppointment = null;
    },
    
    editAppointment(id) {
      this.$router.push(`/appointments/edit/${id}`);
    },
    
    async cancelAppointment(id) {
      if (!confirm('Are you sure you want to cancel this appointment?')) return;
      
      try {
        await appointmentService.deleteAppointment(id);
        this.appointments = this.appointments.filter(a => a.id !== id);
        alert('Appointment cancelled successfully!');
      } catch (error) {
        alert('Failed to cancel appointment. Please try again.');
        console.error(error);
      }
    }
  }
};
</script>

<style scoped>
.user-id-section {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
  margin-bottom: 2rem;
  border-left: 4px solid #667eea;
}

.user-id-section .form-group {
  display: flex;
  align-items: end;
  gap: 1rem;
  flex-wrap: wrap;
}

.user-id-section label {
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  display: block;
}

.user-id-input {
  flex: 1;
  min-width: 200px;
  padding: 0.8rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
}

.instructions {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.instruction-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

/* Rest of your existing styles remain the same */
.loading { text-align: center; padding: 4rem; background: white; border-radius: 10px; }
.spinner { width: 50px; height: 50px; border: 5px solid #f3f3f3; border-top: 5px solid #3498db; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1rem; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

.error-box { text-align: center; padding: 3rem; background: #fee; border-radius: 10px; color: #c33; }

.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem; }
.header h2 { color: #2c3e50; font-size: 2rem; }

.btn { padding: 0.8rem 1.5rem; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; transition: all 0.3s; text-decoration: none; display: inline-block; }
.btn-primary { background-color: #2ecc71; color: white; }
.btn-primary:hover { background-color: #27ae60; transform: translateY(-2px); }

.no-appointments { text-align: center; padding: 4rem; background: white; border-radius: 15px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
.empty-icon { font-size: 5rem; margin-bottom: 1rem; }

.filter-tabs { display: flex; gap: 1rem; margin-bottom: 2rem; flex-wrap: wrap; }
.tab { padding: 0.8rem 1.5rem; border: 2px solid #e0e0e0; background: white; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.3s; }
.tab:hover { border-color: #3498db; }
.tab.active { background: #3498db; color: white; border-color: #3498db; }

.appointments-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 1.5rem; }
.appointment-card { background: white; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); transition: all 0.3s; overflow: hidden; }
.appointment-card:hover { transform: translateY(-5px); box-shadow: 0 8px 16px rgba(0,0,0,0.15); }

.card-header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem 1.5rem; display: flex; justify-content: space-between; align-items: center; }
.appointment-number { font-weight: bold; font-size: 1.1rem; }
.status-badge { padding: 0.4rem 0.8rem; border-radius: 20px; font-size: 0.85rem; font-weight: bold; }
.status-badge.pending { background-color: #fff3cd; color: #856404; }
.status-badge.confirmed { background-color: #d4edda; color: #155724; }
.status-badge.completed { background-color: #d1ecf1; color: #0c5460; }
.status-badge.cancelled { background-color: #f8d7da; color: #721c24; }

.card-body { padding: 1.5rem; }
.info-row { display: flex; justify-content: space-between; margin-bottom: 0.8rem; padding-bottom: 0.8rem; border-bottom: 1px solid #f0f0f0; }
.info-row:last-child { border-bottom: none; }
.label { font-weight: 600; color: #555; }
.value { color: #2c3e50; text-align: right; }

.card-footer { display: flex; gap: 0.5rem; padding: 1rem 1.5rem; background-color: #f8f9fa; }
.btn-action { flex: 1; padding: 0.7rem; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; transition: all 0.3s; font-size: 0.9rem; }
.btn-view { background-color: #3498db; color: white; }
.btn-view:hover { background-color: #2980b9; }
.btn-edit { background-color: #f39c12; color: white; }
.btn-edit:hover { background-color: #e67e22; }
.btn-cancel { background-color: #e74c3c; color: white; }
.btn-cancel:hover { background-color: #c0392b; }

.modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center; z-index: 999; }
.modal-content { background: white; border-radius: 12px; padding: 2rem; width: 90%; max-width: 500px; box-shadow: 0 8px 20px rgba(0,0,0,0.3); animation: fadeIn 0.3s ease-out; }
.modal-row { margin-bottom: 0.8rem; }
.modal-row strong { display: inline-block; width: 140px; color: #555; }
.modal-footer { text-align: right; margin-top: 1.5rem; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(-10px);} to { opacity: 1; transform: translateY(0);} }

@media (max-width: 768px) {
  .appointments-grid { grid-template-columns: 1fr; }
  .user-id-section .form-group { flex-direction: column; align-items: stretch; }
  .user-id-input { min-width: auto; }
}
</style>