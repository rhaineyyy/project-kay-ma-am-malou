<template>
  <div class="home">
    <div class="hero">
      <h1>Welcome to CiviLink</h1>
      <p>City Hall Online Appointment System</p>
      <p class="subtitle">Schedule your city hall services appointments online - fast, easy, and convenient!</p>
      <div class="hero-buttons">
        <router-link to="/appointments/new" class="btn btn-primary">
          📅 Book an Appointment
        </router-link>
        <router-link to="/appointments" class="btn btn-secondary">
          📋 View My Appointments
        </router-link>
      </div>
    </div>

    <div class="services-section">
      <h2>Available City Hall Services</h2>
      <div class="services-grid">
        <div class="service-card">
          <div class="service-icon">📜</div>
          <h3>Civil Registry</h3>
          <ul>
            <li>Birth Certificate</li>
            <li>Marriage Certificate</li>
            <li>Death Certificate</li>
            <li>CENOMAR</li>
          </ul>
        </div>

        <div class="service-card">
          <div class="service-icon">🏢</div>
          <h3>Business Permits</h3>
          <ul>
            <li>New Business Permit</li>
            <li>Permit Renewal</li>
            <li>Mayor's Permit</li>
            <li>Sanitary Permit</li>
          </ul>
        </div>

        <div class="service-card">
          <div class="service-icon">🏠</div>
          <h3>Building Permits</h3>
          <ul>
            <li>Construction Permit</li>
            <li>Renovation Permit</li>
            <li>Occupancy Permit</li>
            <li>Demolition Permit</li>
          </ul>
        </div>

        <div class="service-card">
          <div class="service-icon">📄</div>
          <h3>Clearances</h3>
          <ul>
            <li>Barangay Clearance</li>
            <li>Police Clearance</li>
            <li>Community Tax Certificate</li>
            <li>Residency Certificate</li>
          </ul>
        </div>

        <div class="service-card">
          <div class="service-icon">💰</div>
          <h3>Tax & Treasury</h3>
          <ul>
            <li>Real Property Tax</li>
            <li>Business Tax</li>
            <li>Tax Clearance</li>
            <li>Payment Processing</li>
          </ul>
        </div>

        <div class="service-card">
          <div class="service-icon">ℹ️</div>
          <h3>Public Services</h3>
          <ul>
            <li>Legal Assistance</li>
            <li>Social Services</li>
            <li>Health Services</li>
            <li>General Inquiries</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="features">
      <h2>Why Use CiviLink?</h2>
      <div class="features-grid">
        <div class="feature-card">
          <h3>⏰ Save Time</h3>
          <p>No more long queues! Book your slot in advance</p>
        </div>
        <div class="feature-card">
          <h3>📱 Convenient</h3>
          <p>Book anytime, anywhere from your device</p>
        </div>
        <div class="feature-card">
          <h3>🔔 Reminders</h3>
          <p>Get notified about your upcoming appointments</p>
        </div>
        <div class="feature-card">
          <h3>📊 Track Status</h3>
          <p>Monitor your appointment status in real-time</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>

<style scoped>
.home {
  text-align: center;
}

.hero {
  background: linear-gradient(135deg, #181d34 0%, #182773 100%);
  color: white;
  padding: 4rem 2rem;
  border-radius: 15px;
  margin-bottom: 3rem;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 0.5rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
}

.hero p {
  font-size: 1.3rem;
  margin-bottom: 1rem;
}

.subtitle {
  font-size: 1.1rem !important;
  opacity: 0.9;
  margin-bottom: 2rem !important;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 1rem 2rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  font-size: 1.1rem;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 12px rgba(0,0,0,0.2);
}

.btn-primary {
  background-color: #2ecc71;
  color: white;
}

.btn-secondary {
  background-color: white;
  color: #667eea;
}

.services-section {
  margin: 4rem 0;
}

.services-section h2 {
  color: #2c3e50;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.service-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: all 0.3s;
  text-align: left;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.15);
}

.service-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.service-card h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.4rem;
}

.service-card ul {
  list-style: none;
  padding: 0;
}

.service-card li {
  padding: 0.5rem 0;
  color: #555;
  border-bottom: 1px solid #f0f0f0;
}

.service-card li:last-child {
  border-bottom: none;
}

.service-card li:before {
  content: "✓ ";
  color: #2ecc71;
  font-weight: bold;
  margin-right: 0.5rem;
}

.features {
  margin: 4rem 0;
}

.features h2 {
  color: #2c3e50;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 2rem;
  border-radius: 12px;
  transition: all 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
}

.feature-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.feature-card p {
  color: #555;
  line-height: 1.6;
}
</style>