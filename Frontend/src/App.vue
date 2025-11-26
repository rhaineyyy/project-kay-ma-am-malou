<template>
  <div id="app" class="gov-layout">
    <!-- TOP NAV (Admin and Citizen share a unified professional header) -->
    <header class="topbar" :class="{ 'admin': isAdminPage }">
      <div class="brand">
        <div class="seal" aria-hidden="true">🏛️</div>
        <div class="brand-text">
          <h1>CiviLink</h1>
          <p class="sub">City Hall Online Appointment System</p>
        </div>
      </div>

      <nav class="topnav" v-if="showNavigation">
        <ul class="links">
          <li v-if="isAdminPage"><router-link to="/admin/dashboard">Dashboard</router-link></li>
          <li v-if="isAdminPage"><router-link to="/admin/reports">Reports</router-link></li>
          <li v-if="isAdminPage"><router-link to="/admin/appointments">Appointments</router-link></li>
          <li v-if="isAdminPage"><router-link to="/admin/users">Users</router-link></li>

          <template v-if="!isAdminPage">
            <li><router-link to="/">Home</router-link></li>
            <li v-if="userRole === 'citizen'"><router-link to="/appointments">My Appointments</router-link></li>
            <li v-if="userRole === 'citizen'"><router-link to="/appointments/new">Book Appointment</router-link></li>
            <li v-if="userRole === 'citizen'"><router-link to="/dashboard">Dashboard</router-link></li>
          </template>
        </ul>

        <div class="actions">
          <span v-if="isLoggedIn" class="user-info" :title="userName">
            <span class="role-pill" :class="userRole">{{ userRole === 'admin' ? 'Administrator' : 'Citizen' }}</span>
            <span class="name">{{ userName }}</span>
          </span>

          <button v-if="isLoggedIn" class="btn logout" @click="logout">Logout</button>
          <router-link v-else class="btn login" to="/login">Login</router-link>
        </div>
      </nav>
    </header>

    <!-- MAIN CONTENT -->
    <main class="container" :class="{ 'auth-page': !showNavigation && !isAdminPage }">
      <router-view />
    </main>

    <!-- FOOTER -->
    <footer class="footer" v-if="showNavigation || isAdminPage">
      <div class="footer-inner">
        <div class="left">
          <small>&copy; 2024 City of CivilLink · All rights reserved</small>
        </div>
        <div class="right">
          <small class="accessibility">Accessibility · Privacy · Terms</small>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  computed: {
    // ...existing code...
    isLoggedIn() {
      return !!localStorage.getItem('token');
    },
    userRole() {
      try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        return user.role;
      } catch {
        return null;
      }
    },
    userName() {
      try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        return user.fullname || user.name || 'User';
      } catch {
        return 'User';
      }
    },
    isAdminPage() {
      return this.$route.path.startsWith('/admin');
    },
    showNavigation() {
      const isAuthPage = this.$route.name === 'Login' || this.$route.name === 'Register';
      return !isAuthPage;
    }
  },
  methods: {
    // ...existing code...
    logout() {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      this.$router.push('/login');
    }
  }
}
</script>

<style>
/* Professional government palette */
:root {
  --nav-bg: #0b2a45;     /* deep navy */
  --nav-admin-bg: #082033;
  --accent: #b9973a;     /* dignified gold */
  --muted: #6b7a86;
  --surface: #f7f9fb;
  --card: #ffffff;
  --border: #e6ecf2;
  --text: #0f2333;
}

/* Reset */
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: "Segoe UI", Roboto, system-ui, -apple-system, "Helvetica Neue", Arial; background: var(--surface); color: var(--text); }

/* Layout */
.gov-layout { min-height: 100vh; display: flex; flex-direction: column; }

/* Topbar */
.topbar {
  background: linear-gradient(90deg, rgba(11,42,69,0.98), rgba(9,32,49,0.98));
  color: #fff;
  padding: 0.8rem 1.25rem;
  display: flex;
  align-items: center;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.topbar.admin {
  background: linear-gradient(90deg, var(--nav-admin-bg), rgba(8,32,49,0.95));
  box-shadow: 0 2px 8px rgba(4,10,20,0.2);
}

/* Brand */
.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.seal {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(255,255,255,0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  border: 2px solid rgba(255,255,255,0.06);
}

.brand-text h1 {
  font-size: 1.05rem;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: #fff;
}

.brand-text .sub {
  font-size: 0.78rem;
  color: rgba(255,255,255,0.85);
  margin-top: 2px;
}

/* Top nav */
.topnav {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.topnav .links { list-style: none; display: flex; gap: 0.6rem; align-items: center; margin-right: 1rem; }
.topnav .links li a {
  color: rgba(255,255,255,0.9);
  padding: 0.45rem 0.75rem;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.92rem;
  transition: background 180ms ease, color 180ms ease;
}
.topnav .links li a.router-link-active,
.topnav .links li a:hover {
  background: rgba(255,255,255,0.06);
  color: #fff;
  box-shadow: inset 0 -2px 0 var(--accent, #b9973a);
}

/* Actions */
.actions { display: flex; align-items: center; gap: 0.6rem; }

.user-info { display: flex; align-items: center; gap: 0.6rem; color: rgba(255,255,255,0.95); font-size: 0.9rem; }
.role-pill {
  display: inline-block;
  padding: 0.18rem 0.5rem;
  border-radius: 999px;
  background: rgba(255,255,255,0.08);
  color: rgba(255,255,255,0.95);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.3px;
}
.role-pill.admin { background: rgba(185,120,40,0.12); border: 1px solid rgba(185,120,40,0.2); }

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.8rem;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
}
.btn.login { background: rgba(255,255,255,0.08); color: #fff; border-color: rgba(255,255,255,0.06); }
.btn.logout { background: transparent; color: rgba(255,255,255,0.95); border-color: rgba(255,255,255,0.06); }
.btn.logout:hover { background: rgba(255,255,255,0.06); }

/* Main container */
.container {
  flex: 1;
  max-width: 1100px;
  width: 100%;
  margin: 1.25rem auto;
  padding: 1.25rem;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(20,35,50,0.04);
}

/* Auth pages: full bleed */
.container.auth-page {
  margin: 0;
  max-width: 100%;
  border-radius: 0;
  box-shadow: none;
  border: none;
  padding: 2rem;
}

/* Footer */
.footer {
  background: #0d2b45;
  color: rgba(255,255,255,0.9);
  padding: 0.9rem 1.25rem;
  border-top: 1px solid rgba(255,255,255,0.03);
  margin-top: 1.25rem;
}
.footer-inner { display: flex; justify-content: space-between; align-items: center; max-width: 1100px; margin: 0 auto; }
.footer small { color: rgba(255,255,255,0.75); font-size: 0.85rem; }

/* Responsiveness */
@media (max-width: 880px) {
  .topnav .links { display: none; }
  .brand-text h1 { font-size: 1rem; }
  .container { margin: 0.8rem; padding: 0.9rem; }
  .footer-inner { flex-direction: column; gap: 0.4rem; text-align: center; }
}
</style>