<template>
  <div class="admin-container">
    <!-- Header Section -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <i class="fas fa-users-cog"></i>
          Gestión de Usuarios
        </h1>
        <p class="page-subtitle">Administra usuarios del sistema y crea nuevas cuentas</p>
      </div>
    </div>

    <!-- Info Banner -->
    <div class="info-banner">
      <div class="banner-icon">
        <i class="fas fa-info-circle"></i>
      </div>
      <div class="banner-content">
        <h4>Crear Usuarios</h4>
        <p>Puedes crear cuentas de tipo <strong>Administrador</strong> o <strong>Manicurista</strong></p>
      </div>
    </div>

    <!-- Create User Form -->
    <div class="form-section">
      <div class="form-card">
        <div class="form-header">
          <h3>
            <i class="fas fa-user-plus"></i>
            Crear Nuevo Usuario
          </h3>
        </div>
        
        <form @submit.prevent="create" class="user-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">
                <i class="fas fa-user"></i>
                Nombre Completo
              </label>
              <input 
                v-model="f.name" 
                class="form-control modern-input" 
                placeholder="Nombre del usuario"
                required 
              />
            </div>
            
            <div class="form-group">
              <label class="form-label">
                <i class="fas fa-envelope"></i>
                Correo Electrónico
              </label>
              <input 
                v-model="f.email" 
                type="email" 
                class="form-control modern-input" 
                placeholder="email@ejemplo.com"
                required 
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">
                <i class="fas fa-lock"></i>
                Contraseña
              </label>
              <input 
                v-model="f.password" 
                type="password" 
                class="form-control modern-input" 
                placeholder="Contraseña temporal"
                required 
                minlength="6"
              />
            </div>
            
            <div class="form-group">
              <label class="form-label">
                <i class="fas fa-user-tag"></i>
                Rol del Usuario
              </label>
              <select v-model="f.role" class="form-select modern-select">
                <option value="manicurist">👋 Manicurista</option>
                <option value="admin">⚙️ Administrador</option>
              </select>
            </div>
          </div>

          <div class="form-row" v-if="f.role === 'manicurist'">
            <div class="form-group">
              <label class="form-label">
                <i class="fas fa-spa"></i>
                Especialidad
              </label>
              <select v-model="f.specialty" class="form-select modern-select">
                <option value="hands">👋 Manos</option>
                <option value="feet">🦶 Pies</option>
              </select>
            </div>
            <div class="form-group">
              <!-- Empty space for alignment -->
            </div>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-create" :disabled="loading">
              <i v-if="loading" class="fas fa-spinner fa-spin"></i>
              <i v-else class="fas fa-user-plus"></i>
              {{ loading ? 'Creando...' : 'Crear Usuario' }}
            </button>
            <button type="button" class="btn btn-reset" @click="resetForm">
              <i class="fas fa-undo"></i>
              Limpiar
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Success Message -->
    <div v-if="showSuccess" class="success-message">
      <div class="success-content">
        <i class="fas fa-check-circle"></i>
        <span>Usuario creado exitosamente</span>
      </div>
    </div>

    <!-- Users List (if you want to add it later) -->
    <div class="users-section" v-if="false">
      <div class="section-header">
        <h3>
          <i class="fas fa-users"></i>
          Usuarios Registrados
        </h3>
      </div>
      <!-- Users list would go here -->
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { reactive, ref } from 'vue'

const f = reactive({ 
  name: '', 
  email: '', 
  password: '', 
  role: 'manicurist', 
  specialty: 'hands' 
})

const loading = ref(false)
const showSuccess = ref(false)

function resetForm() {
  f.name = ''
  f.email = ''
  f.password = ''
  f.role = 'manicurist'
  f.specialty = 'hands'
}

async function create() {
  loading.value = true
  try {
    await axios.post('/api/admin/users', f)
    resetForm()
    showSuccess.value = true
    setTimeout(() => {
      showSuccess.value = false
    }, 3000)
  } catch (error) {
    console.error('Error creating user:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.admin-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Header Styles */
.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.header-content {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 3rem 2rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.page-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin: 0;
}

/* Info Banner */
.info-banner {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  padding: 1.5rem 2rem;
  border-radius: 15px;
  margin-bottom: 3rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 5px 20px rgba(79, 172, 254, 0.3);
}

.banner-icon {
  font-size: 2.5rem;
  opacity: 0.9;
}

.banner-content h4 {
  margin: 0 0 0.5rem 0;
  font-size: 1.3rem;
  font-weight: 600;
}

.banner-content p {
  margin: 0;
  opacity: 0.9;
  line-height: 1.4;
}

/* Form Section */
.form-section {
  margin-bottom: 3rem;
}

.form-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.form-header {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  padding: 2rem;
  text-align: center;
}

.form-header h3 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

.user-form {
  padding: 2.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-weight: 600;
  color: #333;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
}

.modern-input, .modern-select {
  border: 2px solid #e1e5e9;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f8f9fa;
}

.modern-input:focus, .modern-select:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  outline: none;
  background: white;
}

.modern-select {
  cursor: pointer;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e9ecef;
}

.btn-create {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 1rem 2rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  cursor: pointer;
  font-size: 1rem;
}

.btn-create:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(40, 167, 69, 0.3);
}

.btn-create:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-reset {
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 12px;
  padding: 1rem 2rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  cursor: pointer;
  font-size: 1rem;
}

.btn-reset:hover {
  background: #5a6268;
  transform: translateY(-2px);
}

/* Success Message */
.success-message {
  position: fixed;
  top: 2rem;
  right: 2rem;
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(40, 167, 69, 0.3);
  z-index: 1000;
  animation: slideIn 0.3s ease;
}

.success-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 600;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Users Section (for future use) */
.users-section {
  margin-top: 4rem;
}

.section-header {
  background: #f8f9fa;
  padding: 1.5rem 2rem;
  border-radius: 15px;
  margin-bottom: 2rem;
  border-left: 4px solid #667eea;
}

.section-header h3 {
  margin: 0;
  color: #333;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.3rem;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .admin-container {
    padding: 1rem 0.5rem;
  }
  
  .page-title {
    font-size: 2rem;
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .header-content {
    padding: 2rem 1rem;
  }
  
  .info-banner {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .banner-icon {
    font-size: 2rem;
  }
  
  .user-form {
    padding: 2rem 1.5rem;
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .form-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-create, .btn-reset {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
  
  .success-message {
    top: 1rem;
    right: 1rem;
    left: 1rem;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 1.75rem;
  }
  
  .form-header {
    padding: 1.5rem 1rem;
  }
  
  .user-form {
    padding: 1.5rem 1rem;
  }
  
  .info-banner {
    padding: 1rem 1.5rem;
  }
  
  .banner-content h4 {
    font-size: 1.1rem;
  }
  
  .banner-content p {
    font-size: 0.9rem;
  }
}
</style>
