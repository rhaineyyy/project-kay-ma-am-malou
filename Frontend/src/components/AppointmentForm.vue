<template>
  <div class="appointment-form-page">
    <div class="form-container">
      <div class="form-header">
        <h2>📅 Book New Appointment</h2>
        <p class="subtitle">Fill out the form below to schedule your city hall service</p>
      </div>

      <!-- User ID Section -->
      <div class="user-id-section">
        <div class="form-group">
          <label for="userId">Your User ID *</label>
          <input
            id="userId"
            v-model="form.userId"
            type="text"
            required
            placeholder="Enter your user ID"
            class="user-id-input"
          />
          <small class="help-text">
            💡 Don't have a User ID? Leave this blank to generate a new one
          </small>
        </div>
      </div>

      <form @submit.prevent="handleSubmit" class="appointment-form">
        <!-- Personal Information -->
        <div class="section">
          <h3 class="section-title">Personal Information</h3>
          
          <div class="form-row">
            <div class="form-group">
              <label for="fullName">Full Name *</label>
              <input
                id="fullName"
                v-model="form.citizenName"
                type="text"
                required
                placeholder="Enter your full name"
              />
            </div>

            <div class="form-group">
              <label for="contactNumber">Contact Number *</label>
              <input
                id="contactNumber"
                v-model="form.contactNumber"
                type="tel"
                required
                placeholder="09XX-XXX-XXXX"
                pattern="[0-9]{11}"
                maxlength="11"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="address">Complete Address *</label>
            <textarea
              id="address"
              v-model="form.address"
              rows="3"
              required
              placeholder="Street, Barangay, City/Municipality, Province"
            ></textarea>
          </div>
        </div>

        <!-- Service Selection -->
        <div class="section">
          <h3 class="section-title">Select Service Type</h3>
          
          <div class="services-grid">
            <div 
              v-for="service in services" 
              :key="service.id"
              :class="['service-card', {selected: form.serviceType === service.name}]"
              @click="selectService(service)"
            >
              <div class="service-icon">{{ service.icon }}</div>
              <div class="service-name">{{ service.name }}</div>
              <div class="service-department">{{ service.department }}</div>
            </div>
          </div>
        </div>

        <!-- Appointment Schedule -->
        <div class="section">
          <h3 class="section-title">Appointment Schedule</h3>
          
          <div class="form-row">
            <div class="form-group">
              <label for="date">📅 Appointment Date *</label>
              <input
                id="date"
                v-model="form.date"
                type="date"
                required
                :min="minDate"
                :max="maxDate"
              />
              <small class="date-help">Appointments available from {{ minDate }} to {{ maxDate }}</small>
            </div>

            <div class="form-group">
              <label for="time">⏰ Preferred Time Slot *</label>
              <select id="time" v-model="form.timeSlot" required>
                <option value="">Select time slot</option>
                <option value="08:00 AM">08:00 AM - Morning</option>
                <option value="09:00 AM">09:00 AM - Morning</option>
                <option value="10:00 AM">10:00 AM - Morning</option>
                <option value="11:00 AM">11:00 AM - Morning</option>
                <option value="01:00 PM">01:00 PM - Afternoon</option>
                <option value="02:00 PM">02:00 PM - Afternoon</option>
                <option value="03:00 PM">03:00 PM - Afternoon</option>
                <option value="04:00 PM">04:00 PM - Afternoon</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Purpose/Details -->
        <div class="section">
          <h3 class="section-title">Purpose / Additional Details</h3>
          
          <div class="form-group">
            <label for="purpose">📝 Purpose of Visit *</label>
            <textarea
              id="purpose"
              v-model="form.purpose"
              rows="4"
              required
              placeholder="Please describe the purpose of your appointment and any specific requirements..."
            ></textarea>
          </div>
        </div>

        <!-- Summary Section -->
        <div v-if="form.serviceType" class="summary-section">
          <h3 class="section-title">Appointment Summary</h3>
          <div class="summary-card">
            <div class="summary-row">
              <strong>Service:</strong> {{ form.serviceType }}
            </div>
            <div class="summary-row">
              <strong>Department:</strong> {{ form.department }}
            </div>
            <div class="summary-row">
              <strong>Date & Time:</strong> {{ formatDisplayDate(form.date) }} at {{ form.timeSlot }}
            </div>
            <div class="summary-row">
              <strong>Citizen:</strong> {{ form.citizenName }}
            </div>
          </div>
        </div>

        <!-- Submit Button -->
        <div class="form-actions">
          <button type="submit" class="btn btn-submit" :disabled="submitting">
            <span v-if="!submitting">
              📨 Submit Appointment Request
            </span>
            <span v-else class="submitting-text">
              <div class="loading-spinner-small"></div>
              Processing...
            </span>
          </button>
          <button type="button" @click="goBack" class="btn btn-cancel">
            ← Back to Dashboard
          </button>
        </div>
      </form>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="modal-overlay" @click="closeSuccessModal">
      <div class="modal-content success-modal" @click.stop>
        <div class="success-icon">✅</div>
        <h3>Appointment Submitted Successfully!</h3>
        
        <div class="success-details">
          <div class="detail-item">
            <strong>Your User ID:</strong> {{ submittedAppointment.userId }}
          </div>
          <div class="detail-item">
            <strong>Service:</strong> {{ submittedAppointment.serviceType }}
          </div>
          <div class="detail-item">
            <strong>Date:</strong> {{ formatDisplayDate(submittedAppointment.date) }}
          </div>
          <div class="detail-item">
            <strong>Time:</strong> {{ submittedAppointment.timeSlot }}
          </div>
          <div class="detail-item">
            <strong>Status:</strong> <span class="status-pending">Pending Confirmation</span>
          </div>
        </div>

        <div class="important-note">
          <h4>📋 Important:</h4>
          <p>• <strong>Save your User ID:</strong> You'll need this to view and manage your appointments</p>
          <p>• Status updates will be sent to your contact number</p>
          <p>• Arrive 15 minutes before your scheduled time</p>
          <p>• Bring valid ID and required documents</p>
        </div>

        <div class="modal-actions">
          <button @click="goToAppointments" class="btn btn-primary">
            View My Appointments
          </button>
          <button @click="goToDashboard" class="btn btn-secondary">
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import appointmentService from '@/services/appointmentService';

export default {
  name: 'AppointmentForm',
  data() {
    return {
      form: {
        userId: '',
        citizenName: '',
        contactNumber: '',
        address: '',
        serviceType: '',
        date: '',
        timeSlot: '',
        purpose: '',
        status: 'pending',
        department: ''
      },
      services: [
        { id: 1, name: 'Barangay Clearance', icon: '🏘️', department: 'Barangay Affairs' },
        { id: 2, name: 'Community Tax Certificate (Cedula)', icon: '📄', department: 'Treasurer\'s Office' },
        { id: 3, name: 'Business Permit', icon: '💼', department: 'Business Permits & Licensing' },
        { id: 4, name: 'Business Renewal', icon: '🔄', department: 'Business Permits & Licensing' },
        { id: 5, name: 'Residency Certificate', icon: '🏠', department: 'Civil Registry' },
        { id: 6, name: 'Building Permit', icon: '🏢', department: 'Engineering Office' },
        { id: 7, name: 'Health Certificate', icon: '💊', department: 'City Health Office' },
        { id: 8, name: 'Marriage License', icon: '💑', department: 'Civil Registry' },
        { id: 9, name: 'Police Clearance', icon: '🛡️', department: 'Police Station' },
        { id: 10, name: 'NBI Clearance', icon: '🔍', department: 'NBI Office' },
        { id: 11, name: 'Occupancy Permit', icon: '🔑', department: 'Engineering Office' },
        { id: 12, name: 'Real Property Tax', icon: '💰', department: 'Treasurer\'s Office' },
        { id: 13, name: 'Death Certificate', icon: '📜', department: 'Civil Registry' },
        { id: 14, name: 'Birth Certificate', icon: '👶', department: 'Civil Registry' },
        { id: 15, name: 'Mayor\'s Permit', icon: '🏛️', department: 'Mayor\'s Office' },
        { id: 16, name: 'Vaccination Certificate', icon: '💉', department: 'City Health Office' }
      ],
      submitting: false,
      showSuccessModal: false,
      submittedAppointment: null
    };
  },
  computed: {
    minDate() {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow.toISOString().split('T')[0];
    },
    maxDate() {
      const threeMonthsLater = new Date();
      threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3);
      return threeMonthsLater.toISOString().split('T')[0];
    }
  },
  methods: {
    selectService(service) {
      this.form.serviceType = service.name;
      this.form.department = service.department;
      console.log('✅ Selected service:', service.name, 'Department:', service.department);
    },

    generateUserId() {
      const timestamp = Date.now().toString(36);
      const randomStr = Math.random().toString(36).substr(2, 5).toUpperCase();
      const userId = `USER_${timestamp}_${randomStr}`;
      console.log('🆔 Generated User ID:', userId);
      return userId;
    },

    async handleSubmit() {
      console.log('🚀 Starting appointment submission...');
      
      // Validation
      if (!this.form.serviceType) {
        alert('Please select a service type');
        return;
      }

      if (!this.form.citizenName || !this.form.contactNumber || !this.form.address) {
        alert('Please fill in all required personal information');
        return;
      }

      if (!this.form.date || !this.form.timeSlot) {
        alert('Please select appointment date and time');
        return;
      }

      // Generate User ID if not provided
      if (!this.form.userId.trim()) {
        this.form.userId = this.generateUserId();
      }

      // Validate contact number
      const cleanContact = this.form.contactNumber.replace(/\D/g, '');
      if (!/^[0-9]{11}$/.test(cleanContact)) {
        alert('Please enter a valid 11-digit contact number (e.g., 09171234567)');
        return;
      }

      // Format contact number
      this.form.contactNumber = cleanContact;

      console.log('📋 Final form data before submission:', this.form);

      this.submitting = true;
      try {
        const result = await appointmentService.createAppointment(this.form);
        console.log('🎉 Appointment submission successful:', result);
        
        // Show success modal with details
        this.submittedAppointment = {
          userId: this.form.userId,
          serviceType: this.form.serviceType,
          date: this.form.date,
          timeSlot: this.form.timeSlot
        };
        
        this.showSuccessModal = true;
        
        // Reset form after successful submission
        this.resetForm();
        
      } catch (error) {
        console.error('💥 Appointment submission error:', error);
        alert(`Failed to submit appointment. Please try again.\n\nError: ${error.message}`);
      } finally {
        this.submitting = false;
      }
    },

    resetForm() {
      // Keep only the userId, reset other fields
      const userId = this.form.userId;
      this.form = {
        userId: userId,
        citizenName: '',
        contactNumber: '',
        address: '',
        serviceType: '',
        date: '',
        timeSlot: '',
        purpose: '',
        status: 'pending',
        department: ''
      };
      console.log('🔄 Form reset completed');
    },

    formatDisplayDate(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    },

    closeSuccessModal() {
      this.showSuccessModal = false;
    },

    goToAppointments() {
      this.showSuccessModal = false;
      this.$router.push(`/appointments`);
    },

    goToDashboard() {
      this.showSuccessModal = false;
      this.$router.push('/');
    },

    goBack() {
      if (confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
        this.$router.push('/');
      }
    }
  }
};
</script>

<style scoped>
.appointment-form-page {
  min-height: calc(100vh - 200px);
  padding: 1rem 0;
  background: #f8f9fa;
}

.form-container {
  max-width: 1000px;
  margin: 0 auto;
  background: white;
  border-radius: 15px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.12);
  overflow: hidden;
}

.form-header {
  background: linear-gradient(135deg, #11162d 0%, #202757 100%);
  color: white;
  padding: 2.5rem;
  text-align: center;
}

.form-header h2 {
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.subtitle {
  opacity: 0.9;
  font-size: 1.1rem;
  margin: 0;
}

.user-id-section {
  background: #f8f9fa;
  padding: 1.5rem 2rem;
  border-bottom: 1px solid #e9ecef;
}

.user-id-section .form-group {
  margin-bottom: 0;
}

.user-id-input {
  font-family: monospace;
  font-weight: 600;
  letter-spacing: 1px;
}

.help-text {
  color: #666;
  font-size: 0.85rem;
  margin-top: 0.5rem;
  display: block;
}

.appointment-form {
  padding: 2rem;
}

.section {
  margin-bottom: 2.5rem;
  padding: 1.5rem;
  background: #fafbfc;
  border-radius: 12px;
  border: 1px solid #e9ecef;
}

.section-title {
  color: #2c3e50;
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 3px solid #667eea;
  font-weight: 600;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 600;
  font-size: 1rem;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.9rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s;
  font-family: inherit;
  background: white;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  background: #fafbff;
}

.date-help {
  color: #666;
  font-size: 0.85rem;
  margin-top: 0.5rem;
  display: block;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}

.service-card {
  background: white;
  border: 3px solid #e0e0e0;
  border-radius: 12px;
  padding: 1.5rem 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
}

.service-card:hover {
  border-color: #667eea;
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.15);
}

.service-card.selected {
  border-color: #667eea;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
}

.service-icon {
  font-size: 2.5rem;
  margin-bottom: 0.8rem;
}

.service-name {
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 0.3rem;
}

.service-department {
  font-size: 0.75rem;
  opacity: 0.8;
  line-height: 1.2;
}

.service-card.selected .service-department {
  opacity: 0.9;
}

.summary-section {
  background: linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%);
  border: 2px solid #667eea;
}

.summary-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.summary-row {
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
}

.summary-row:last-child {
  border-bottom: none;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #f0f0f0;
}

.btn {
  flex: 1;
  padding: 1rem 2rem;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn-submit {
  background: linear-gradient(135deg, #171c33 0%, #476bce 100%);
  color: white;
  font-size: 1.1rem;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

.btn-submit:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.btn-cancel {
  background: #f8f9fa;
  color: #6c757d;
  border: 2px solid #e0e0e0;
}

.btn-cancel:hover {
  background: #e9ecef;
  border-color: #ccc;
}

.submitting-text {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.loading-spinner-small {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* Success Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 1rem;
}

.success-modal {
  background: white;
  border-radius: 15px;
  padding: 2.5rem;
  max-width: 500px;
  width: 100%;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  animation: modalAppear 0.3s ease-out;
}

@keyframes modalAppear {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.success-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
}

.success-modal h3 {
  color: #2ecc71;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  font-weight: 700;
}

.success-details {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  text-align: left;
}

.detail-item {
  margin-bottom: 0.5rem;
  padding: 0.3rem 0;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.status-pending {
  color: #f39c12;
  font-weight: bold;
}

.important-note {
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  text-align: left;
}

.important-note h4 {
  color: #856404;
  margin-bottom: 0.8rem;
  font-size: 1rem;
}

.important-note p {
  color: #856404;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  line-height: 1.4;
}

.important-note p:last-child {
  margin-bottom: 0;
}

.modal-actions {
  display: flex;
  gap: 1rem;
}

.modal-actions .btn {
  flex: 1;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-primary:hover,
.btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .form-container {
    margin: 0.5rem;
    border-radius: 10px;
  }

  .form-header {
    padding: 2rem 1.5rem;
  }

  .form-header h2 {
    font-size: 1.8rem;
  }

  .appointment-form {
    padding: 1.5rem;
  }

  .section {
    padding: 1rem;
    margin-bottom: 2rem;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .services-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 0.8rem;
  }

  .service-card {
    padding: 1rem 0.5rem;
  }

  .service-icon {
    font-size: 2rem;
  }

  .form-actions {
    flex-direction: column;
  }

  .modal-actions {
    flex-direction: column;
  }

  .success-modal {
    padding: 1.5rem;
    margin: 1rem;
  }
}

@media (max-width: 480px) {
  .services-grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  }
  
  .service-name {
    font-size: 0.8rem;
  }
  
  .service-department {
    font-size: 0.7rem;
  }
}
</style>