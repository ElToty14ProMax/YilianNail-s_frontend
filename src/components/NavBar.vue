<template>
  <nav class="modern-navbar">
    <div class="navbar-container">
      <!-- Brand Section -->
      <div class="navbar-brand">
        <RouterLink to="/" class="brand-link">
          <div class="brand-icon">
            <i class="fas fa-spa"></i>
          </div>
          <span class="brand-text">Yilian's Nails</span>
        </RouterLink>
      </div>

      <!-- Mobile Menu Toggle -->
      <button 
        class="mobile-toggle"
        @click="mobileMenuOpen = !mobileMenuOpen"
        :class="{ 'active': mobileMenuOpen }"
      >
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>

      <!-- Navigation Menu -->
      <div class="navbar-menu" :class="{ 'mobile-open': mobileMenuOpen }">
        <ul class="navbar-nav">
          <li class="nav-item" v-if="isClient">
            <RouterLink 
              class="nav-link" 
              to="/availability"
              @click="closeMobileMenu"
            >
              <i class="fas fa-calendar-alt"></i>
              <span>Reservar</span>
            </RouterLink>
          </li>
          <li class="nav-item" v-if="isClient">
            <RouterLink 
              class="nav-link" 
              to="/my-reservations"
              @click="closeMobileMenu"
            >
              <i class="fas fa-bookmark"></i>
              <span>Mis Reservas</span>
            </RouterLink>
          </li>
          <li class="nav-item" v-if="isManicurist">
            <RouterLink 
              class="nav-link" 
              to="/my-work"
              @click="closeMobileMenu"
            >
              <i class="fas fa-briefcase"></i>
              <span>Mi Trabajo</span>
            </RouterLink>
          </li>
          <li class="nav-item" v-if="isAdmin || isManicurist">
            <RouterLink 
              class="nav-link" 
              to="/services"
              @click="closeMobileMenu"
            >
              <i class="fas fa-spa"></i>
              <span>Servicios</span>
            </RouterLink>
          </li>
          <li class="nav-item" v-if="isAdmin">
            <RouterLink 
              class="nav-link" 
              to="/admin/users"
              @click="closeMobileMenu"
            >
              <i class="fas fa-users-cog"></i>
              <span>Usuarios</span>
            </RouterLink>
          </li>
        </ul>

        <!-- User Section -->
        <div class="navbar-user">
          <!-- User Info (when authenticated) -->
          <div v-if="isAuthenticated" class="user-info">
            <div class="user-avatar">
              <i class="fas fa-user-circle"></i>
            </div>
            <div class="user-details">
              <span class="user-name">{{ auth.user?.name }}</span>
              <span class="user-role">{{ getRoleText(auth.user?.role) }}</span>
            </div>
            <div class="user-actions">
              <button class="btn btn-logout" @click="logout">
                <i class="fas fa-sign-out-alt"></i>
                <span class="btn-text">Salir</span>
              </button>
            </div>
          </div>

          <!-- Auth Buttons (when not authenticated) -->
          <div v-else class="auth-buttons">
            <RouterLink 
              class="btn btn-register" 
              to="/register"
              @click="closeMobileMenu"
            >
              <i class="fas fa-user-plus"></i>
              <span>Registrarse</span>
            </RouterLink>
            <RouterLink 
              class="btn btn-login" 
              to="/login"
              @click="closeMobileMenu"
            >
              <i class="fas fa-sign-in-alt"></i>
              <span>Entrar</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const mobileMenuOpen = ref(false)

const isAuthenticated = computed(() => !!auth.token)
const isAdmin = computed(() => auth.user?.role === 'admin')
const isManicurist = computed(() => auth.user?.role === 'manicurist')
const isClient = computed(() => auth.user?.role === 'client')

function getRoleText(role) {
  const roles = {
    'admin': 'Administrador',
    'manicurist': 'Manicurista',
    'client': 'Cliente'
  }
  return roles[role] || role
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

async function logout() {
  await auth.logout()
  closeMobileMenu()
  router.push('/')
}
</script>

<style scoped>
.modern-navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
  position: sticky;
  top: 0;
  z-index: 1000;
  margin-bottom: 0;
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 70px;
}

/* Brand Section */
.navbar-brand {
  flex-shrink: 0;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: white;
  font-weight: 700;
  font-size: 1.5rem;
  transition: all 0.3s ease;
}

.brand-link:hover {
  color: rgba(255, 255, 255, 0.9);
  transform: scale(1.05);
}

.brand-icon {
  font-size: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  backdrop-filter: blur(10px);
}

.brand-text {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  letter-spacing: -0.5px;
}

/* Mobile Toggle */
.mobile-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.mobile-toggle:hover {
  background: rgba(255, 255, 255, 0.2);
}

.hamburger-line {
  width: 20px;
  height: 2px;
  background: white;
  margin: 2px 0;
  transition: all 0.3s ease;
  border-radius: 1px;
}

.mobile-toggle.active .hamburger-line:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.mobile-toggle.active .hamburger-line:nth-child(2) {
  opacity: 0;
}

.mobile-toggle.active .hamburger-line:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -6px);
}

/* Navigation Menu */
.navbar-menu {
  display: flex;
  align-items: center;
  gap: 2rem;
  flex: 1;
  justify-content: space-between;
  margin-left: 2rem;
}

.navbar-nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  position: relative;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  border-radius: 10px;
  transition: all 0.3s ease;
  font-weight: 500;
  position: relative;
  overflow: hidden;
}

.nav-link::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
  border-radius: 10px;
}

.nav-link:hover::before {
  transform: scaleX(1);
}

.nav-link:hover {
  color: white;
  transform: translateY(-1px);
}

.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  backdrop-filter: blur(10px);
}

.nav-link i {
  font-size: 1rem;
}

/* User Section */
.navbar-user {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  backdrop-filter: blur(10px);
}

.user-avatar {
  font-size: 2rem;
  color: rgba(255, 255, 255, 0.9);
}

.user-details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.user-name {
  color: white;
  font-weight: 600;
  font-size: 0.9rem;
  line-height: 1.2;
}

.user-role {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.75rem;
  text-transform: capitalize;
}

.user-actions {
  margin-left: 0.5rem;
}

.btn-logout {
  background: rgba(220, 53, 69, 0.8);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  font-size: 0.85rem;
  font-weight: 500;
  backdrop-filter: blur(10px);
}

.btn-logout:hover {
  background: rgba(220, 53, 69, 1);
  transform: translateY(-1px);
}

.auth-buttons {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.btn-register {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  padding: 0.5rem 1rem;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  font-weight: 500;
  font-size: 0.9rem;
  backdrop-filter: blur(10px);
}

.btn-register:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
  color: white;
  transform: translateY(-1px);
}

.btn-login {
  background: rgba(255, 255, 255, 0.9);
  color: #667eea;
  border: none;
  border-radius: 10px;
  padding: 0.5rem 1rem;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  font-weight: 600;
  font-size: 0.9rem;
  backdrop-filter: blur(10px);
}

.btn-login:hover {
  background: white;
  color: #5a6fd8;
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
}

/* Mobile Styles */
@media (max-width: 768px) {
  .mobile-toggle {
    display: flex;
  }

  .navbar-menu {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    flex-direction: column;
    padding: 2rem 1rem;
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    margin-left: 0;
    gap: 1.5rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(20px);
  }

  .navbar-menu.mobile-open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  .navbar-nav {
    flex-direction: column;
    width: 100%;
    gap: 0.5rem;
  }

  .nav-item {
    width: 100%;
  }

  .nav-link {
    width: 100%;
    justify-content: flex-start;
    padding: 1rem 1.5rem;
    font-size: 1rem;
    background: rgba(255, 255, 255, 0.1);
    margin-bottom: 0.5rem;
  }

  .navbar-user {
    width: 100%;
    justify-content: center;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
  }

  .user-info {
    flex-direction: column;
    text-align: center;
    padding: 1rem;
    width: 100%;
    max-width: 300px;
  }

  .user-details {
    align-items: center;
    margin: 0.5rem 0;
  }

  .user-actions {
    margin-left: 0;
    margin-top: 0.5rem;
  }

  .btn-logout {
    padding: 0.75rem 1.5rem;
  }

  .auth-buttons {
    flex-direction: column;
    width: 100%;
    max-width: 300px;
    gap: 1rem;
  }

  .btn-register,
  .btn-login {
    width: 100%;
    justify-content: center;
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
  }

  .brand-text {
    font-size: 1.3rem;
  }

  .brand-icon {
    width: 40px;
    height: 40px;
    font-size: 1.75rem;
  }
}

@media (max-width: 480px) {
  .navbar-container {
    padding: 0 0.75rem;
    min-height: 65px;
  }

  .brand-text {
    font-size: 1.2rem;
  }

  .brand-icon {
    width: 35px;
    height: 35px;
    font-size: 1.5rem;
  }

  .navbar-menu {
    top: 65px;
    padding: 1.5rem 0.75rem;
  }

  .nav-link {
    padding: 0.875rem 1rem;
  }
}

/* Hide mobile menu when clicking outside */
@media (min-width: 769px) {
  .mobile-toggle {
    display: none !important;
  }
  
  .navbar-menu {
    position: static !important;
    transform: none !important;
    opacity: 1 !important;
    visibility: visible !important;
    background: none !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
  }
}
</style>
