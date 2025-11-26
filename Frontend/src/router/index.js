import { createRouter, createWebHistory } from 'vue-router';

import Home from '../components/Home.vue';
import AppointmentList from '../components/AppointmentList.vue';
import AppointmentForm from '../components/AppointmentForm.vue';
import PatientDashboard from '../components/PatientDashboard.vue';
import AdminDashboard from '../components/AdminDashboard.vue';
import Login from '../components/Login.vue';
import Register from '../components/Register.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { 
      path: '/', 
      name: 'Home', 
      component: Home 
    },
    { 
      path: '/login', 
      name: 'Login', 
      component: Login,
      meta: { requiresGuest: true }
    },
    { 
      path: '/register', 
      name: 'Register', 
      component: Register,
      meta: { requiresGuest: true }
    },

    // Citizen Protected Routes
    { 
      path: '/appointments', 
      name: 'Appointments', 
      component: AppointmentList,
      meta: { requiresAuth: true, role: 'citizen' }
    },
    { 
      path: '/appointments/new', 
      name: 'NewAppointment', 
      component: AppointmentForm,
      meta: { requiresAuth: true, role: 'citizen' }
    },
    { 
      path: '/appointments/edit/:id', 
      name: 'EditAppointment', 
      component: AppointmentForm,
      meta: { requiresAuth: true, role: 'citizen' }
    },
    { 
      path: '/dashboard', 
      name: 'PatientDashboard', 
      component: PatientDashboard,
      meta: { requiresAuth: true, role: 'citizen' }
    },

    // Admin Protected Routes
    { 
      path: '/admin/dashboard', 
      name: 'AdminDashboard', 
      component: AdminDashboard,
      meta: { requiresAuth: true, role: 'admin' }
    },
    { 
      path: '/admin/appointments', 
      name: 'AdminAppointments', 
      component: () => import('../components/AdminAppointments.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    { 
      path: '/admin/users', 
      name: 'AdminUsers', 
      component: () => import('../components/AdminUsers.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    { 
      path: '/admin/reports', 
      name: 'AdminReports', 
      component: () => import('../components/AdminReports.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    }
  ]
});

// IMPROVED AUTH GUARD WITH ROLE CHECKING
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (to.meta.requiresAuth && !token) {
    // Redirect to login if trying to access protected route without auth
    next('/login');
  } else if (to.meta.requiresGuest && token) {
    // Redirect to appropriate dashboard if already logged in
    if (user.role === 'admin') {
      next('/admin/dashboard');
    } else {
      next('/dashboard');
    }
  } else if (to.meta.requiresAuth && token) {
    // Check role-based access
    if (to.meta.role && user.role !== to.meta.role) {
      // Redirect to appropriate dashboard based on role
      if (user.role === 'admin') {
        next('/admin/dashboard');
      } else {
        next('/dashboard');
      }
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router;