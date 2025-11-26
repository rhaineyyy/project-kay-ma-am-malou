// src/services/appointmentService.js
const API_BASE_URL = "http://localhost:3000/api";

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log(`🌐 API Call: ${options.method || 'GET'} ${url}`);
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const responseText = await response.text();
    console.log(`📡 Response status: ${response.status}`);
    console.log(`📡 Response body:`, responseText);

    let data;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      console.error('❌ JSON parse error:', parseError);
      throw new Error('Invalid JSON response from server');
    }

    if (!response.ok) {
      const errorMessage = data.error || data.details || `HTTP error! status: ${response.status}`;
      throw new Error(errorMessage);
    }

    return data;
  } catch (error) {
    console.error('❌ API Call Error:', error);
    throw error;
  }
}

export default {
  // GET appointments for user
  async getAppointments(userId) {
    try {
      if (!userId) {
        throw new Error('User ID is required');
      }

      console.log(`📋 Fetching appointments for user: ${userId}`);
      return await apiCall(`/appointments/${userId}`);
    } catch (error) {
      console.error('❌ Error in getAppointments:', error);
      throw new Error(`Failed to fetch appointments: ${error.message}`);
    }
  },

  // CREATE a new appointment
  async createAppointment(formData) {
    try {
      console.log('📝 Creating appointment with data:', formData);
      
      // Ensure all required fields are present
      const appointmentData = {
        userId: formData.userId || '',
        citizenName: formData.citizenName || '',
        contactNumber: formData.contactNumber || '',
        address: formData.address || '',
        serviceType: formData.serviceType || '',
        date: formData.date || '',
        timeSlot: formData.timeSlot || '',
        purpose: formData.purpose || '',
        department: formData.department || 'General',
        status: 'pending'
      };

      console.log('📤 Sending appointment data:', appointmentData);
      
      const result = await apiCall('/appointments', {
        method: 'POST',
        body: JSON.stringify(appointmentData),
      });

      console.log('✅ Appointment created successfully:', result);
      return result;

    } catch (error) {
      console.error('❌ Error in createAppointment:', error);
      throw new Error(`Failed to create appointment: ${error.message}`);
    }
  },

  // DELETE appointment
  async deleteAppointment(appointmentId) {
    try {
      console.log(`🗑️ Deleting appointment: ${appointmentId}`);
      return await apiCall(`/appointments/${appointmentId}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error('❌ Error in deleteAppointment:', error);
      throw new Error(`Failed to cancel appointment: ${error.message}`);
    }
  }
};