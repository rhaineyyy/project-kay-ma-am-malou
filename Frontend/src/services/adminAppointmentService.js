// src/services/adminAppointmentService.js
const ADMIN_API_URL = "http://localhost:3000/api/admin";

export default {
  // Get all appointments (no filters for now)
  async getAllAppointments() {
    try {
      console.log('📋 Fetching all appointments for admin...');
      
      const response = await fetch(`${ADMIN_API_URL}/appointments`);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Server response:', response.status, errorText);
        throw new Error(`Failed to fetch appointments: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      console.log(`✅ Loaded ${data.length} appointments`);
      return data;
    } catch (error) {
      console.error('❌ Admin getAllAppointments error:', error);
      throw new Error(`Failed to load appointments: ${error.message}`);
    }
  },

  // Approve appointment
  async approveAppointment(id) {
    try {
      console.log(`✅ Approving appointment: ${id}`);
      
      const response = await fetch(`${ADMIN_API_URL}/appointments/${id}/approve`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Failed to approve appointment: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ Appointment approved:', data);
      return data;
    } catch (error) {
      console.error('❌ Admin approveAppointment error:', error);
      throw error;
    }
  },

  // Reject appointment
  async rejectAppointment(id, reason = '') {
    try {
      console.log(`❌ Rejecting appointment: ${id}`, reason);
      
      const response = await fetch(`${ADMIN_API_URL}/appointments/${id}/reject`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reason })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Failed to reject appointment: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ Appointment rejected:', data);
      return data;
    } catch (error) {
      console.error('❌ Admin rejectAppointment error:', error);
      throw error;
    }
  },

  // Complete appointment
  async completeAppointment(id) {
    try {
      console.log(`🏁 Completing appointment: ${id}`);
      
      const response = await fetch(`${ADMIN_API_URL}/appointments/${id}/complete`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Failed to complete appointment: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ Appointment completed:', data);
      return data;
    } catch (error) {
      console.error('❌ Admin completeAppointment error:', error);
      throw error;
    }
  }
};