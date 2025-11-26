<template>
  <div class="auth-container">
    <div class="auth-card">

      <h2 class="auth-title">Create an Account</h2>

      <!-- ERROR -->
      <transition name="fade">
        <div v-if="error" class="auth-msg auth-error">
          <span class="error-icon">❌</span>
          {{ error }}
        </div>
      </transition>

      <!-- SUCCESS -->
      <transition name="fade">
        <div v-if="success" class="auth-msg auth-success">
          <span class="success-icon">✅</span>
          {{ success }}
        </div>
      </transition>

      <!-- FULL NAME -->
      <div class="form-group">
        <label>Full Name</label>
        <input
          type="text"
          v-model="form.fullname"
          class="auth-input"
          placeholder="Enter full name"
          :class="{ 'input-error': errors.fullname }"
        />
        <span v-if="errors.fullname" class="field-error">{{ errors.fullname }}</span>
      </div>

      <!-- EMAIL -->
      <div class="form-group">
        <label>Email Address</label>
        <input
          type="email"
          v-model="form.email"
          class="auth-input"
          placeholder="Enter email"
          :class="{ 'input-error': errors.email }"
        />
        <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
      </div>

      <!-- ROLE -->
      <div class="form-group">
        <label>Select Role</label>
        <select v-model="form.role" class="auth-input">
          <option value="citizen">Citizen</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <!-- PASSWORD -->
      <div class="form-group">
        <label>Password</label>
        <input
          type="password"
          v-model="form.password"
          class="auth-input"
          placeholder="Enter password"
          :class="{ 'input-error': errors.password }"
        />
        <span v-if="errors.password" class="field-error">{{ errors.password }}</span>
        <small class="help-text">Minimum of 6 characters.</small>
      </div>

      <!-- CONFIRM PASSWORD -->
      <div class="form-group">
        <label>Confirm Password</label>
        <input
          type="password"
          v-model="form.confirmPassword"
          class="auth-input"
          placeholder="Confirm password"
          :class="{ 'input-error': errors.confirmPassword }"
        />
        <span v-if="errors.confirmPassword" class="field-error">{{ errors.confirmPassword }}</span>
      </div>

      <button
        class="auth-btn"
        :disabled="loading"
        @click="register"
      >
        <span v-if="loading" class="btn-loading">
          <span class="loading-spinner"></span>
          Registering...
        </span>
        <span v-else>Create Account</span>
      </button>

      <p class="text-center mt-3">
        Already have an account?
        <router-link to="/login" class="auth-link">Login here</router-link>
      </p>

    </div>
  </div>
</template>

<script>
import userService from "../services/userService"; // ✅ Use userService instead of api

export default {
  name: "Register",

  data() {
    return {
      form: {
        fullname: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "citizen",
      },
      errors: {},
      error: "",
      success: "",
      loading: false,
    };
  },

  methods: {
    validateEmail(email) {
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return pattern.test(email);
    },

    validateForm() {
      this.errors = {};
      let isValid = true;

      // Full Name validation
      if (!this.form.fullname.trim()) {
        this.errors.fullname = "Full name is required";
        isValid = false;
      }

      // Email validation
      if (!this.form.email.trim()) {
        this.errors.email = "Email is required";
        isValid = false;
      } else if (!this.validateEmail(this.form.email)) {
        this.errors.email = "Please enter a valid email address";
        isValid = false;
      }

      // Password validation
      if (!this.form.password) {
        this.errors.password = "Password is required";
        isValid = false;
      } else if (this.form.password.length < 6) {
        this.errors.password = "Password must be at least 6 characters long";
        isValid = false;
      }

      // Confirm Password validation
      if (!this.form.confirmPassword) {
        this.errors.confirmPassword = "Please confirm your password";
        isValid = false;
      } else if (this.form.password !== this.form.confirmPassword) {
        this.errors.confirmPassword = "Passwords do not match";
        isValid = false;
      }

      return isValid;
    },

    async register() {
      this.error = "";
      this.success = "";

      // Validate form
      if (!this.validateForm()) {
        return;
      }

      this.loading = true;

      try {
        console.log('📝 Attempting registration...', this.form);
        
        // Remove confirmPassword before sending to API
        const { confirmPassword, ...payload } = this.form;

        // ✅ Use userService.register instead of api.post
        const response = await userService.register(payload);

        console.log('✅ Registration successful:', response);

        this.success = response.message || "Registration successful! Redirecting to login...";

        setTimeout(() => {
          this.$router.push("/login");
        }, 2000);

      } catch (err) {
        console.error('❌ Registration error:', err);
        
        // Better error handling
        this.error = err.message || "Registration failed. Please try again.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  font-family: "Poppins", sans-serif;
}

.auth-card {
  width: 100%;
  max-width: 450px;
  background: rgba(255, 255, 255, 0.96);
  padding: 40px 30px;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  animation: fadeUp 0.5s ease;
}

.auth-title {
  font-size: 28px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 30px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* INPUTS */
.form-group {
  margin-bottom: 1.5rem;
  position: relative;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #2c3e50;
}

.auth-input {
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  border: 2px solid #dfe6ee;
  font-size: 15px;
  outline: none;
  background: #f8f9fc;
  transition: 0.3s;
}

.auth-input:focus {
  border-color: #667eea;
  background: #fff;
  box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
  transform: translateY(-1px);
}

.auth-input.input-error {
  border-color: #e74c3c;
  background: #fff5f5;
}

.help-text {
  margin-top: 5px;
  font-size: 0.8rem;
  color: #777;
}

.field-error {
  color: #e74c3c;
  font-size: 0.85rem;
  margin-top: 0.3rem;
  display: block;
}

/* BUTTON */
.auth-btn {
  width: 100%;
  padding: 15px;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s;
  position: relative;
  overflow: hidden;
}

.auth-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.auth-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* LINKS */
.auth-link {
  color: #667eea;
  font-weight: 600;
  text-decoration: none;
}

.auth-link:hover {
  color: #764ba2;
  text-decoration: underline;
}

/* MESSAGES */
.auth-msg {
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 14px;
  text-align: center;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 500;
}

.auth-error {
  background: #ffe6e6;
  color: #d63031;
  border: 1px solid #ff7675;
}

.auth-success {
  background: #e6f7e6;
  color: #2ecc71;
  border: 1px solid #27ae60;
}

.error-icon,
.success-icon {
  font-size: 16px;
}

/* Fade animation */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

/* Card animation */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(25px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 480px) {
  .auth-card {
    padding: 30px 20px;
  }
  
  .auth-title {
    font-size: 24px;
  }
}
</style>