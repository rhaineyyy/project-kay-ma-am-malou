<template>
  <div class="admin-users">
    <!-- Header -->
    <div class="page-header">
      <button @click="goToDashboard" class="back-button">
        ← Back to Dashboard
      </button>
      <h1>👥 User Management</h1>
      <p>Manage system users and their permissions</p>
    </div>

    <!-- User Statistics -->
    <div class="user-stats">
      <div class="stat-card">
        <div class="stat-icon">👤</div>
        <div class="stat-info">
          <h3>{{ statistics.totalUsers }}</h3>
          <p>Total Users</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🏠</div>
        <div class="stat-info">
          <h3>{{ statistics.citizens }}</h3>
          <p>Citizens</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⚙️</div>
        <div class="stat-info">
          <h3>{{ statistics.admins }}</h3>
          <p>Administrators</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">✅</div>
        <div class="stat-info">
          <h3>{{ statistics.activeUsers }}</h3>
          <p>Active Users</p>
        </div>
      </div>
    </div>

    <!-- Filters and Actions -->
    <div class="controls-section">
      <div class="search-box">
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Search users by name or email..."
          class="search-input"
        >
        <span class="search-icon">🔍</span>
      </div>

      <div class="filter-controls">
        <select v-model="roleFilter" class="filter-select">
          <option value="all">All Roles</option>
          <option value="citizen">Citizen</option>
          <option value="admin">Administrator</option>
        </select>

        <select v-model="statusFilter" class="filter-select">
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <button @click="showAddUserModal = true" class="btn btn-primary">
          + Add New User
        </button>
      </div>
    </div>

    <!-- Users Table -->
    <div class="users-table-container">
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading users...</p>
      </div>

      <div v-else-if="filteredUsers.length === 0" class="empty-state">
        <div class="empty-icon">👥</div>
        <h3>No users found</h3>
        <p>Try adjusting your search or filters</p>
      </div>

      <div v-else class="table-wrapper">
        <table class="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Contact</th>
              <th>Role</th>
              <th>Status</th>
              <th>Registration Date</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in filteredUsers" :key="user.id">
              <td class="user-info">
                <div class="user-avatar">
                  {{ getUserInitials(user.fullname) }}
                </div>
                <div class="user-details">
                  <strong>{{ user.fullname }}</strong>
                  <small>{{ user.email }}</small>
                </div>
              </td>
              <td>
                <div class="contact-info">
                  <span v-if="user.phone">{{ user.phone }}</span>
                  <span v-else class="no-info">Not provided</span>
                </div>
              </td>
              <td>
                <span :class="['role-badge', user.role]">
                  {{ user.role.toUpperCase() }}
                </span>
              </td>
              <td>
                <span :class="['status-badge', user.status]">
                  {{ user.status.toUpperCase() }}
                </span>
              </td>
              <td>
                <span class="date-cell">{{ formatDate(user.createdAt) }}</span>
              </td>
              <td>
                <span class="date-cell">
                  {{ user.lastLogin ? formatDate(user.lastLogin) : 'Never' }}
                </span>
              </td>
              <td>
                <div class="action-buttons">
                  <button 
                    @click="editUser(user)"
                    class="btn-action btn-edit"
                    title="Edit User"
                  >
                    ✏️
                  </button>
                  <button 
                    v-if="user.role === 'citizen'"
                    @click="promoteToAdmin(user.id)"
                    class="btn-action btn-promote"
                    title="Promote to Admin"
                  >
                    ⬆️
                  </button>
                  <button 
                    v-if="user.role === 'admin' && user.id !== currentUserId"
                    @click="demoteToCitizen(user.id)"
                    class="btn-action btn-demote"
                    title="Demote to Citizen"
                  >
                    ⬇️
                  </button>
                  <button 
                    v-if="user.id !== currentUserId"
                    @click="toggleUserStatus(user)"
                    :class="['btn-action', user.status === 'active' ? 'btn-deactivate' : 'btn-activate']"
                    :title="user.status === 'active' ? 'Deactivate' : 'Activate'"
                  >
                    {{ user.status === 'active' ? '🚫' : '✅' }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add User Modal -->
    <div v-if="showAddUserModal" class="modal-overlay" @click="closeModals">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>Add New User</h3>
          <button @click="closeModals" class="close-btn">×</button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="addNewUser" class="user-form">
            <div class="form-group">
              <label>Full Name *</label>
              <input v-model="newUser.fullname" type="text" required class="form-input">
            </div>
            <div class="form-group">
              <label>Email Address *</label>
              <input v-model="newUser.email" type="email" required class="form-input">
            </div>
            <div class="form-group">
              <label>Phone Number</label>
              <input v-model="newUser.phone" type="tel" class="form-input" placeholder="Optional">
            </div>
            <div class="form-group">
              <label>Role *</label>
              <select v-model="newUser.role" required class="form-input">
                <option value="citizen">Citizen</option>
                <option value="admin">Administrator</option>
              </select>
            </div>
            <div class="form-group">
              <label>Initial Password *</label>
              <input v-model="newUser.password" type="password" required class="form-input" placeholder="Set temporary password">
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button @click="closeModals" class="btn btn-secondary">Cancel</button>
          <button @click="addNewUser" class="btn btn-primary">Create User</button>
        </div>
      </div>
    </div>

    <!-- Edit User Modal -->
    <div v-if="editingUser" class="modal-overlay" @click="closeModals">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>Edit User</h3>
          <button @click="closeModals" class="close-btn">×</button>
        </div>
        <div class="modal-body">
          <form class="user-form">
            <div class="form-group">
              <label>Full Name *</label>
              <input v-model="editingUser.fullname" type="text" required class="form-input">
            </div>
            <div class="form-group">
              <label>Email Address *</label>
              <input v-model="editingUser.email" type="email" required class="form-input">
            </div>
            <div class="form-group">
              <label>Phone Number</label>
              <input v-model="editingUser.phone" type="tel" class="form-input">
            </div>
            <div class="form-group">
              <label>Role *</label>
              <select v-model="editingUser.role" required class="form-input">
                <option value="citizen">Citizen</option>
                <option value="admin">Administrator</option>
              </select>
            </div>
            <div class="form-group">
              <label>Status *</label>
              <select v-model="editingUser.status" required class="form-input">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button @click="closeModals" class="btn btn-secondary">Cancel</button>
          <button @click="updateUser" class="btn btn-primary">Save Changes</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import appointmentService from '@/services/appointmentService';
export default {
  name: 'AdminUsers',
  data() {
    return {
      users: [],
      loading: true,
      searchQuery: '',
      roleFilter: 'all',
      statusFilter: 'all',
      showAddUserModal: false,
      editingUser: null,
      newUser: {
        fullname: '',
        email: '',
        phone: '',
        role: 'citizen',
        password: ''
      },
      statistics: {
        totalUsers: 0,
        citizens: 0,
        admins: 0,
        activeUsers: 0
      },
      currentUserId: 1 // In real app, get from logged in user
    };
  },
  computed: {
    filteredUsers() {
      return this.users.filter(user => {
        const matchesSearch = user.fullname.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                            user.email.toLowerCase().includes(this.searchQuery.toLowerCase());
        const matchesRole = this.roleFilter === 'all' || user.role === this.roleFilter;
        const matchesStatus = this.statusFilter === 'all' || user.status === this.statusFilter;

        return matchesSearch && matchesRole && matchesStatus;
      });
    }
  },
  async mounted() {
    await this.loadUsers();
  },
  watch: {
    filteredUsers: {
      handler(newVal) {
        this.updateStatistics(newVal);
      },
      immediate: true
    }
  },
  methods: {
    goToDashboard() {
      this.$router.push('/admin/dashboard');
    },

    async loadUsers() {
      try {
        this.loading = true;
        // Mock data - replace with actual API call
        this.users = [
          {
            id: 1,
            fullname: 'Admin User',
            email: 'admin@civillink.gov',
            phone: '0917-111-2222',
            role: 'admin',
            status: 'active',
            createdAt: '2024-01-01',
            lastLogin: '2024-01-10'
          },
          {
            id: 2,
            fullname: 'Juan Dela Cruz',
            email: 'juan.delacruz@email.com',
            phone: '0917-123-4567',
            role: 'citizen',
            status: 'active',
            createdAt: '2024-01-05',
            lastLogin: '2024-01-10'
          },
          {
            id: 3,
            fullname: 'Maria Santos',
            email: 'maria.santos@email.com',
            phone: '0918-765-4321',
            role: 'citizen',
            status: 'active',
            createdAt: '2024-01-06',
            lastLogin: '2024-01-09'
          },
          {
            id: 4,
            fullname: 'Pedro Reyes',
            email: 'pedro.reyes@email.com',
            phone: '0919-555-8888',
            role: 'citizen',
            status: 'inactive',
            createdAt: '2024-01-07',
            lastLogin: '2024-01-08'
          },
          {
            id: 5,
            fullname: 'Anna Lopez',
            email: 'anna.lopez@email.com',
            phone: null,
            role: 'citizen',
            status: 'active',
            createdAt: '2024-01-08',
            lastLogin: null
          }
        ];
      } catch (error) {
        console.error('Failed to load users:', error);
        alert('Failed to load users. Please try again.');
      } finally {
        this.loading = false;
      }
    },

    updateStatistics(users) {
      this.statistics.totalUsers = users.length;
      this.statistics.citizens = users.filter(u => u.role === 'citizen').length;
      this.statistics.admins = users.filter(u => u.role === 'admin').length;
      this.statistics.activeUsers = users.filter(u => u.status === 'active').length;
    },

    getUserInitials(fullname) {
      return fullname
        .split(' ')
        .map(name => name[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
    },

    formatDate(date) {
      if (!date) return 'N/A';
      return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    },

    editUser(user) {
      this.editingUser = { ...user };
    },

    async updateUser() {
      if (this.editingUser) {
        try {
          // In real app: await api.put(`/users/${this.editingUser.id}`, this.editingUser);
          const index = this.users.findIndex(u => u.id === this.editingUser.id);
          if (index !== -1) {
            this.users[index] = { ...this.editingUser };
          }
          alert('User updated successfully!');
          this.closeModals();
        } catch (error) {
          alert('Failed to update user. Please try again.');
        }
      }
    },

    async promoteToAdmin(userId) {
      if (confirm('Are you sure you want to promote this user to administrator?')) {
        try {
          // In real app: await api.put(`/users/${userId}/promote`);
          const user = this.users.find(u => u.id === userId);
          if (user) {
            user.role = 'admin';
          }
          alert('User promoted to administrator successfully!');
        } catch (error) {
          alert('Failed to promote user. Please try again.');
        }
      }
    },

    async demoteToCitizen(userId) {
      if (confirm('Are you sure you want to demote this administrator to citizen?')) {
        try {
          // In real app: await api.put(`/users/${userId}/demote`);
          const user = this.users.find(u => u.id === userId);
          if (user) {
            user.role = 'citizen';
          }
          alert('Administrator demoted to citizen successfully!');
        } catch (error) {
          alert('Failed to demote user. Please try again.');
        }
      }
    },

    async toggleUserStatus(user) {
      const newStatus = user.status === 'active' ? 'inactive' : 'active';
      const action = newStatus === 'active' ? 'activate' : 'deactivate';
      
      if (confirm(`Are you sure you want to ${action} this user?`)) {
        try {
          // In real app: await api.put(`/users/${user.id}/status`, { status: newStatus });
          user.status = newStatus;
          alert(`User ${action}d successfully!`);
        } catch (error) {
          alert(`Failed to ${action} user. Please try again.`);
        }
      }
    },

    async addNewUser() {
      try {
        // In real app: await api.post('/users', this.newUser);
        const newUser = {
          id: Math.max(...this.users.map(u => u.id)) + 1,
          ...this.newUser,
          status: 'active',
          createdAt: new Date().toISOString().split('T')[0],
          lastLogin: null
        };
        this.users.push(newUser);
        alert('User created successfully!');
        this.closeModals();
        this.resetNewUserForm();
      } catch (error) {
        alert('Failed to create user. Please try again.');
      }
    },

    resetNewUserForm() {
      this.newUser = {
        fullname: '',
        email: '',
        phone: '',
        role: 'citizen',
        password: ''
      };
    },

    closeModals() {
      this.showAddUserModal = false;
      this.editingUser = null;
    }
  }
};
</script>

<style scoped>
.admin-users {
  padding: 2rem 0;
}

.page-header {
  margin-bottom: 2rem;
}

.back-button {
  background: white;
  border: 2px solid #e0e0e0;
  padding: 0.7rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
  color: #2c3e50;
  transition: all 0.3s;
  margin-bottom: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.back-button:hover {
  background: #212741;
  color: white;
  border-color: #a3b1f0;
  transform: translateX(-3px);
}

.page-header h1 {
  color: #2c3e50;
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
}

.page-header p {
  color: #666;
  font-size: 1.1rem;
}

.user-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: rgba(194, 198, 244, 0.322);
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.373);
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: transform 0.3s;
}

.stat-card:hover {
  transform: translateY(-3px);
}

.stat-icon {
  font-size: 2rem;
  width: 50px;
  text-align: center;
}

.stat-info h3 {
  font-size: 1.8rem;
  color: #2c3e50;
  margin: 0 0 0.3rem 0;
  font-weight: 700;
}

.stat-info p {
  color: #666;
  margin: 0;
  font-size: 0.9rem;
}

.controls-section {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
  display: flex;
  gap: 1.5rem;
  align-items: flex-end;
  flex-wrap: wrap;
}

.search-box {
  position: relative;
  flex: 1;
  min-width: 300px;
}

.search-input {
  width: 100%;
  padding: 0.8rem 1rem 0.8rem 2.5rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-icon {
  position: absolute;
  left: 0.8rem;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
}

.filter-controls {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}

.filter-select {
  padding: 0.8rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
  background: white;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-select:focus {
  outline: none;
  border-color: #667eea;
}

.btn {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  text-decoration: none;
  display: inline-block;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover {
  background: #5a6fd8;
  transform: translateY(-1px);
}

.users-table-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  overflow: hidden;
}

.loading-state, .empty-state {
  padding: 3rem;
  text-align: center;
  color: #666;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.table-wrapper {
  overflow-x: auto;
}

.users-table {
  width: 100%;
  border-collapse: collapse;
}

.users-table th {
  background: #f8f9fa;
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #2c3e50;
  border-bottom: 2px solid #e9ecef;
  white-space: nowrap;
}

.users-table td {
  padding: 1rem;
  border-bottom: 1px solid #e9ecef;
  vertical-align: middle;
}

.users-table tr:hover {
  background: #f8f9fa;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.8rem;
}

.user-details {
  display: flex;
  flex-direction: column;
}

.user-details strong {
  color: #2c3e50;
}

.user-details small {
  color: #666;
  font-size: 0.8rem;
}

.contact-info .no-info {
  color: #999;
  font-style: italic;
}

.role-badge {
  padding: 0.4rem 0.8rem;
  border-radius: 15px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.role-badge.citizen {
  background: #e3f2fd;
  color: #1976d2;
}

.role-badge.admin {
  background: #fff3cd;
  color: #856404;
}

.status-badge {
  padding: 0.4rem 0.8rem;
  border-radius: 15px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-badge.active {
  background: #d4edda;
  color: #155724;
}

.status-badge.inactive {
  background: #f8d7da;
  color: #721c24;
}

.date-cell {
  font-size: 0.9rem;
  color: #666;
}

.action-buttons {
  display: flex;
  gap: 0.3rem;
  flex-wrap: wrap;
}

.btn-action {
  padding: 0.5rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s;
  background: transparent;
}

.btn-edit:hover {
  background: #fff3cd;
}

.btn-promote:hover {
  background: #d4edda;
}

.btn-demote:hover {
  background: #f8d7da;
}

.btn-activate:hover {
  background: #d4edda;
}

.btn-deactivate:hover {
  background: #f8d7da;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-content {
  background: white;
  border-radius: 12px;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e9ecef;
  background: #f8f9fa;
  border-radius: 12px 12px 0 0;
}

.modal-header h3 {
  margin: 0;
  color: #2c3e50;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #666;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #333;
}

.modal-body {
  padding: 1.5rem;
}

.user-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: 600;
  color: #2c3e50;
  font-size: 0.9rem;
}

.form-input {
  padding: 0.8rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s;
  font-family: inherit;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.modal-footer {
  padding: 1.5rem;
  border-top: 1px solid #e9ecef;
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
}

@media (max-width: 768px) {
  .controls-section {
    flex-direction: column;
    align-items: stretch;
  }

  .search-box {
    min-width: auto;
  }

  .filter-controls {
    justify-content: space-between;
  }

  .user-stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .action-buttons {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .users-table {
    font-size: 0.8rem;
  }

  .users-table th,
  .users-table td {
    padding: 0.5rem;
  }

  .user-stats {
    grid-template-columns: 1fr;
  }
}
</style>