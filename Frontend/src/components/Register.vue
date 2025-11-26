<template>
  <div class="auth-container">
    <div class="background-gradient"></div>

    <div class="auth-card">
      <div class="gov-header">
        <div class="gov-logo">
          <div class="logo-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L3 7V21H21V7L12 2Z" fill="url(#logoGradient)" stroke="url(#logoGradient)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M9 22V12H15V22" fill="url(#logoGradient)" stroke="url(#logoGradient)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <defs>
                <linearGradient id="logoGradient" x1="3" y1="2" x2="21" y2="21" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#3A82EE"/>
                  <stop offset="1" stop-color="#0E58C7"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span class="logo-text">CiviLink</span>
        </div>
        <h1 class="auth-title">Create Your Citizen Account</h1>
        <p class="auth-subtitle">Securely register to access government services.</p>
      </div>

      <p v-if="error" class="auth-msg auth-error">{{ error }}</p>
      <p v-if="success" class="auth-msg auth-success">{{ success }}</p>

      <form @submit.prevent="register">
        <!-- FULL NAME -->
        <div class="form-group">
          <label for="fullname">Full Name</label>
          <input
            id="fullname"
            type="text"
            v-model="form.fullname"
            placeholder="Enter full name"
            class="auth-input"
            :class="{ 'input-error': errors.fullname }"
            required
          />
          <span v-if="errors.fullname" class="field-error">{{ errors.fullname }}</span>
        </div>

        <!-- EMAIL -->
        <div class="form-group">
          <label for="email">Email Address</label>
          <input
            id="email"
            type="email"
            v-model="form.email"
            placeholder="Enter email"
            class="auth-input"
            :class="{ 'input-error': errors.email }"
            required
          />
          <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
        </div>

        <!-- PASSWORD -->
        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            type="password"
            v-model="form.password"
            placeholder="Enter password"
            class="auth-input"
            :class="{ 'input-error': errors.password }"
            required
          />
          <span v-if="errors.password" class="field-error">{{ errors.password }}</span>
          <small class="help-text">Minimum of 6 characters.</small>
        </div>

        <!-- CONFIRM PASSWORD -->
        <div class="form-group">
          <label for="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            v-model="form.confirmPassword"
            placeholder="Confirm password"
            class="auth-input"
            :class="{ 'input-error': errors.confirmPassword }"
            required
          />
          <span v-if="errors.confirmPassword" class="field-error">{{ errors.confirmPassword }}</span>
        </div>

        <button class="auth-btn" type="submit" :disabled="loading">
          <span v-if="loading" class="btn-loading">
            <span class="loading-spinner"></span>
            Registering...
          </span>
          <span v-else>Create Account</span>
        </button>
      </form>

      <p class="text-center mt-3 registration-link-text">
        Already have an account?
        <router-link to="/login" class="auth-link">Login here</router-link>
      </p>

      <div class="security-notice">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#0E58C7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M12 17V12L12 7" stroke="#0E58C7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.6;"/>
        </svg>
        <span>
          **This is a secure government system.** All activity is monitored.
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import userService from "../services/userService";

export default {
  name: "RegisterCitizen",
  data() {
    return {
      form: {
        fullname: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "citizen" // Citizen only
      },
      errors: {},
      error: "",
      success: "",
      loading: false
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

      if (!this.form.fullname.trim()) {
        this.errors.fullname = "Full name is required";
        isValid = false;
      }
      if (!this.form.email.trim()) {
        this.errors.email = "Email is required";
        isValid = false;
      } else if (!this.validateEmail(this.form.email)) {
        this.errors.email = "Please enter a valid email address";
        isValid = false;
      }
      if (!this.form.password) {
        this.errors.password = "Password is required";
        isValid = false;
      } else if (this.form.password.length < 6) {
        this.errors.password = "Password must be at least 6 characters";
        isValid = false;
      }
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

      if (!this.validateForm()) return;

      this.loading = true;
      try {
        const { confirmPassword, ...payload } = this.form;
        const response = await userService.register(payload);
        this.success = response.message || "Registration successful! Redirecting to login...";
        setTimeout(() => this.$router.push("/login"), 2000);
      } catch (err) {
        this.error = err.message || "Registration failed. Please try again.";
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>

<style scoped>
.auth-container { position: relative; min-height: 100vh; display: flex; justify-content: center; align-items: center; background: #F0F6FC; font-family: "Inter", sans-serif; padding: 40px 20px; }
.background-gradient { position: absolute; width: 100%; height: 100%; top: 0; left: 0; background: linear-gradient(135deg, #E0F2F7 0%, #D4EEF7 50%, #C3E7F3 100%); filter: blur(5px); opacity: 0.8; z-index: 0; }
.auth-card { width: 100%; max-width: 550px; background: #fff; padding: 40px; border-radius: 12px; box-shadow: 0 15px 35px rgba(0,0,0,0.1); border: 1px solid #E0EBF5; position: relative; z-index: 1; overflow: hidden; }
.auth-card::before { content: ""; position: absolute; top: 0; left: 0; width: 100%; height: 8px; background: linear-gradient(90deg, #3A82EE 0%, #0E58C7 100%); border-radius: 12px 12px 0 0; }
.gov-header { text-align: center; margin-bottom: 35px; padding-bottom: 25px; border-bottom: 1px solid #EAEFF5; }
.gov-logo { display: flex; align-items: center; justify-content: center; margin-bottom: 20px; }
.logo-icon { width: 56px; height: 56px; background: #E8F4FC; border-radius: 50%; margin-right: 15px; border: 2px solid #E0EBF5; display: flex; align-items: center; justify-content: center; }
.logo-text { font-size: 32px; font-weight: 700; color: #0E58C7; font-family: "Poppins", sans-serif; }
.auth-title { font-size: 28px; font-weight: 600; color: #2C3E50; margin-bottom: 10px; }
.auth-subtitle { font-size: 16px; color: #627D98; line-height: 1.6; }
.form-group { margin-bottom: 1.8rem; }
.form-group label { display: block; margin-bottom: 0.8rem; font-weight: 600; font-size: 0.9rem; color: #2C3E50; }
.auth-input { width: 100%; padding: 15px 18px; border-radius: 8px; border: 1px solid #E0EBF5; font-size: 17px; outline: none; transition: all 0.25s; background: #fff; }
.auth-input:focus { border-color: #3A82EE; box-shadow: 0 0 0 4px rgba(58, 130, 238, 0.15); }
.field-error { color: #DC3545; font-size: 0.85rem; margin-top: 0.3rem; display: block; }
.help-text { font-size: 0.8rem; color: #777; margin-top: 5px; }

/* --- Button design matching login --- */
.auth-btn {
  width: 100%;
  padding: 16px 20px;
  background: #0A3D91;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 56px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(7, 9, 13, 0.65);
  transition: all 0.3s ease;
}

.auth-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(10, 61, 145, 0.4);
  background: #122443;
}

.auth-btn:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 2px 10px rgba(10, 61, 145, 0.3);
  background: #092B68;
}

.auth-btn:disabled {
  background: #718096;
  color: #E2E8F0;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
  opacity: 0.7;
}

.auth-link { color: #0E58C7; font-weight: 600; text-decoration: none; }
.auth-link:hover { color: #3A82EE; text-decoration: underline; }
.registration-link-text { font-size: 0.95rem; color: #627D98; margin-top: 1.5rem; text-align: center; }
.auth-msg { padding: 14px 18px; border-radius: 8px; font-size: 15px; margin-bottom: 25px; text-align: center; font-weight: 500; border-width: 1px; border-style: solid; }
.auth-error { background: #FFF1F1; color: #DC3545; border-color: #FFDADA; }
.auth-success { background: #EAFBF0; color: #28A745; border-color: #C6EDD0; }
.security-notice { display: flex; align-items: flex-start; margin-top: 2.5rem; padding: 15px; background: #E8F4FC; border-radius: 8px; font-size: 0.85rem; color: #0E58C7; border: 1px solid #BEE0F6; line-height: 1.5; box-shadow: 0 1px 5px rgba(0,0,0,0.05); }
.security-notice svg { margin-right: 12px; flex-shrink: 0; margin-top: 1px; }
.btn-loading { display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
.loading-spinner { width: 16px; height: 16px; border: 2px solid transparent; border-top: 2px solid white; border-radius: 50%; animation: spin 1s linear infinite; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
</style>
