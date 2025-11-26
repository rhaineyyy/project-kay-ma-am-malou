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
        <h1 class="auth-title">Your Government Services Portal</h1>
        <p class="auth-subtitle">Securely access your public services and information.</p>
      </div>

      <p v-if="error" class="auth-msg auth-error">{{ error }}</p>
      <p v-if="success" class="auth-msg auth-success">{{ success }}</p>

      <form @submit.prevent="loginUser">
        <div class="form-group">
          <label for="email">Email Address</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="Enter your official email"
            class="auth-input"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Enter your password"
            class="auth-input"
            required
          />
        </div>

        <button class="auth-btn" type="submit" :disabled="loading">
          {{ loading ? "Authenticating..." : "Login to CiviLink" }}
        </button>
      </form>

      <p class="text-center mt-3 registration-link-text">
        New to CiviLink?
        <router-link to="/register" class="auth-link">Register for an account</router-link>
      </p>

      <div class="demo-accounts">
        <h4><span class="demo-icon">💡</span> For Demonstration Purposes:</h4>
        <div class="demo-account">
          <strong>Citizen:</strong> citizen@example.com / `password123`
        </div>
        <div class="demo-account">
          <strong>Admin:</strong> admin@civilink.gov / `admin123`
        </div>
      </div>
      
      <div class="security-notice">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
// (Keep the script block exactly as it was, as the logic is unchanged)
import userService from "../services/userService";

export default {
  name: "Login",
  data() {
    return {
      email: "",
      password: "",
      error: "",
      success: "",
      loading: false,
    };
  },
  methods: {
    async loginUser() {
      this.loading = true;
      this.error = "";
      this.success = "";

      try {
        const res = await userService.login({
          email: this.email,
          password: this.password,
        });

        // Save user + token
        localStorage.setItem("user", JSON.stringify(res.user));
        localStorage.setItem("token", res.token);

        this.success = "Login successful! Redirecting...";

        setTimeout(() => {
          if (res.user.role === "admin") {
            this.$router.push("/admin/dashboard");
          } else {
            this.$router.push("/dashboard");
          }
        }, 1000);

      } catch (err) {
        this.error = err.response?.data?.error || "Invalid email or password";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
/* --- ATTRACTIVE GOVERNMENT PORTAL STYLES --- */

:root {
  /* Modern Government Palette */
  --color-primary-blue: #0E58C7; /* Core Dark Blue */
  --color-dark-blue: #0A3D91; /* Darker blue for button */
  --color-light-blue: #3A82EE; /* Brighter Blue for accents */
  --color-bg-light: #F0F6FC; /* Light background */
  --color-text-dark: #2C3E50; /* Darker text for readability */
  --color-text-medium: #627D98; /* Medium text for subtitles */
  --color-border-light: #E0EBF5; /* Light border */
  --color-success: #28A745;
  --color-error: #DC3545;
  --color-warning: #FFC107;
}

.auth-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: var(--color-bg-light);
  padding: 40px 20px;
  font-family: "Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; /* Modern sans-serif */
  position: relative;
  overflow: hidden;
}

/* Background Gradient (more dynamic) */
.background-gradient {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 0;
  background: linear-gradient(135deg, #E0F2F7 0%, #D4EEF7 50%, #C3E7F3 100%);
  opacity: 0.8;
  filter: blur(5px); /* Soft blur */
}

.auth-card {
  width: 100%;
  max-width: 550px; /* Changed from 480px to 550px for a wider look */
  background: white;
  padding: 40px;
  border-radius: 12px; /* More rounded corners */
  box-shadow: 
    0 15px 35px rgba(0, 0, 0, 0.1),
    0 5px 15px rgba(0, 0, 0, 0.05);
  border: 1px solid var(--color-border-light);
  position: relative;
  z-index: 1;
  overflow: hidden; /* Ensures border-radius cuts off inner elements */
}

/* Top accent bar with gradient */
.auth-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 8px; /* Prominent bar */
  background: linear-gradient(90deg, var(--color-light-blue) 0%, var(--color-primary-blue) 100%);
  border-radius: 12px 12px 0 0;
}

.gov-header {
  text-align: center;
  margin-bottom: 35px;
  padding-bottom: 25px;
  border-bottom: 1px solid #EAEFF5; /* Lighter separator */
}

.gov-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.logo-icon {
  width: 56px; /* Larger icon */
  height: 56px;
  background: #E8F4FC; /* Very light blue background */
  border-radius: 50%; /* Circle icon background */
  margin-right: 15px;
  border: 2px solid var(--color-border-light);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.logo-icon svg {
  transform: translateY(1px); /* Optical alignment */
}

.logo-text {
  font-size: 32px;
  font-weight: 700;
  color: var(--color-primary-blue);
  letter-spacing: -0.5px;
  font-family: "Poppins", sans-serif; /* Modern, clean font */
}

.auth-title {
  font-size: 28px;
  font-weight: 600;
  color: var(--color-text-dark);
  margin: 0 0 10px 0;
}

.auth-subtitle {
  font-size: 16px;
  color: var(--color-text-medium);
  margin: 0;
  line-height: 1.6;
}

.form-group {
  margin-bottom: 1.8rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.8rem;
  color: var(--color-text-dark);
  font-weight: 600;
  font-size: 0.9rem;
}

.auth-input {
  width: 100%;
  padding: 15px 18px;
  border-radius: 8px; /* Slightly more rounded inputs */
  border: 1px solid var(--color-border-light);
  font-size: 17px;
  outline: none;
  transition: all 0.25s ease-in-out;
  background: #fff;
  font-family: inherit;
  box-sizing: border-box;
  color: var(--color-text-dark);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.05);
}

.auth-input:focus {
  border-color: var(--color-light-blue);
  box-shadow: 0 0 0 4px rgba(58, 130, 238, 0.15); /* Soft, vibrant focus ring */
  background: #FAFBFC;
}

.auth-input::placeholder {
  color: #B0BCC7;
}

/* FIXED BUTTON STYLES - Dark Background for Optimal Readability */
.auth-btn {
  width: 100%;
  padding: 16px 20px;
  background: #0E58C7; /* Login theme color */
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
  background: #122443; /* darker on hover */
}

.auth-btn:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 2px 10px rgba(10, 61, 145, 0.3);
  background: #092B68; /* active press */
}

.auth-btn:disabled {
  background: #718096;
  color: #E2E8F0;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
  opacity: 0.7;
}

/* Loading spinner */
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


.registration-link-text {
    font-size: 0.95rem;
    color: var(--color-text-medium);
    margin-top: 1.5rem;
}

.text-center {
  text-align: center;
}

.mt-3 {
  margin-top: 1rem;
}

.auth-msg {
  padding: 14px 18px;
  border-radius: 8px;
  font-size: 15px;
  margin-bottom: 25px;
  text-align: center;
  font-weight: 500;
  line-height: 1.5;
  border-width: 1px;
  border-style: solid;
}

.auth-error {
  background: #FFF1F1;
  color: var(--color-error);
  border-color: #FFDADA;
}

.auth-success {
  background: #EAFBF0;
  color: var(--color-success);
  border-color: #C6EDD0;
}

.demo-accounts {
  margin-top: 2.5rem;
  padding: 1.25rem 1.5rem;
  background: #F8FCFF; /* Lighter background for demo */
  border-radius: 8px;
  border: 1px solid #D6E4EF;
  border-left: 5px solid var(--color-warning); /* Yellow accent for warning */
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.03);
}

.demo-accounts h4 {
  margin: 0 0 0.8rem 0;
  color: #CC8A00; /* Darker yellow/orange for demo title */
  font-size: 0.9rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.demo-icon {
    margin-right: 10px;
    font-size: 1.2rem;
    color: var(--color-warning);
}

.demo-account {
  font-size: 0.88rem;
  color: var(--color-text-medium);
  margin-bottom: 0.5rem;
  line-height: 1.5;
  font-family: 'SFMono-Regular', Consolas, "Liberation Mono", Menlo, Courier, monospace; /* Monospaced font for credentials */
}

.demo-account strong {
  color: var(--color-text-dark);
  font-weight: 700;
}

.security-notice {
  display: flex;
  align-items: flex-start;
  margin-top: 2.5rem;
  padding: 15px;
  background: #E8F4FC; /* Light blue, distinct from card background */
  border-radius: 8px;
  font-size: 0.85rem;
  color: var(--color-primary-blue);
  border: 1px solid #BEE0F6;
  line-height: 1.5;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.05);
}

.security-notice svg {
  margin-right: 12px;
  flex-shrink: 0;
  margin-top: 1px;
}

.security-notice span {
    font-weight: 500;
}

/* Responsive adjustments */
@media (max-width: 550px) {
  .auth-card {
    padding: 30px 25px;
    margin: 15px;
    border-radius: 8px;
    max-width: 90%; /* Allow it to shrink more on small screens */
  }
  .auth-card::before {
    height: 6px;
    border-radius: 8px 8px 0 0;
  }
  .auth-title {
    font-size: 24px;
  }
  .auth-subtitle {
    font-size: 15px;
  }
  .logo-text {
    font-size: 28px;
  }
  .logo-icon {
    width: 48px;
    height: 48px;
    margin-right: 12px;
  }
  .auth-btn {
    padding: 14px 16px;
    font-size: 16px;
    margin-top: 20px;
    min-height: 52px;
  }
  .auth-input {
    padding: 13px 15px;
    font-size: 16px;
  }
  .demo-accounts, .security-notice {
    padding: 1rem;
    font-size: 0.8rem;
  }
  .demo-accounts h4 {
    font-size: 0.8rem;
  }
}

@media (max-width: 380px) {
    .auth-card {
        padding: 25px 18px;
    }
    .auth-title {
        font-size: 22px;
    }
    .auth-subtitle {
        font-size: 14px;
    }
    .logo-text {
        font-size: 26px;
    }
    .logo-icon {
        width: 40px;
        height: 40px;
    }
    .form-group label {
        font-size: 0.85rem;
    }
    .auth-input {
        font-size: 15px;
        padding: 12px 14px;
    }
    .auth-btn {
        font-size: 16px;
        padding: 12px 14px;
        min-height: 48px;
    }
    .security-notice, .demo-accounts {
        font-size: 0.75rem;
    }
}
</style>