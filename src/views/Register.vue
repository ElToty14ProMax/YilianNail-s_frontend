<template>
  <div class="register-container">
    <div class="register-card">
      <div class="register-header">
        <div class="brand-section">
          <div class="brand-icon">
            <i class="fas fa-spa"></i>
          </div>
          <h1 class="brand-title">Yilian's Nails</h1>
          <p class="brand-subtitle">Crea tu cuenta</p>
        </div>
      </div>
      
      <div class="register-body">
        <form @submit.prevent="submit" class="register-form">
          <div class="form-group">
            <label class="form-label">
              <i class="fas fa-user"></i>
              Nombre Completo
            </label>
            <input 
              v-model="f.name" 
              type="text" 
              class="form-control modern-input" 
              placeholder="Tu nombre completo"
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
              placeholder="tu@email.com"
              required 
            />
          </div>
          
          <div class="form-group">
            <label class="form-label">
              <i class="fas fa-lock"></i>
              Contraseña
            </label>
            <div class="password-input-container">
              <input 
                v-model="f.password" 
                :type="showPassword ? 'text' : 'password'" 
                class="form-control modern-input password-input" 
                placeholder="Crea una contraseña segura"
                required 
                minlength="6"
              />
              <button 
                type="button" 
                class="password-toggle"
                @click="showPassword = !showPassword"
              >
                <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
            <div class="password-strength">
              <div class="strength-bar">
                <div class="strength-fill" :class="passwordStrengthClass"></div>
              </div>
              <span class="strength-text" :class="passwordStrengthClass">
                {{ passwordStrengthText }}
              </span>
            </div>
          </div>
          
          <div class="terms-section">
            <label class="checkbox-container">
              <input type="checkbox" v-model="acceptTerms" required>
              <span class="checkmark"></span>
              <span class="checkbox-text">
                Acepto los 
                <a href="#" class="link-primary">términos y condiciones</a> 
                y la 
                <a href="#" class="link-primary">política de privacidad</a>
              </span>
            </label>
          </div>
          
          <button type="submit" class="btn btn-register" :disabled="loading || !acceptTerms">
            <i v-if="loading" class="fas fa-spinner fa-spin"></i>
            <i v-else class="fas fa-user-plus"></i>
            {{ loading ? 'Creando cuenta...' : 'Crear Cuenta' }}
          </button>
        </form>
        
        <div class="register-footer">
          <p class="login-link">
            ¿Ya tienes cuenta? 
            <RouterLink to="/login" class="link-primary">
              <i class="fas fa-sign-in-alt"></i>
              Inicia sesión aquí
            </RouterLink>
          </p>
        </div>
      </div>
    </div>
    
    <div class="background-decoration">
      <div class="decoration-circle circle-1"></div>
      <div class="decoration-circle circle-2"></div>
      <div class="decoration-circle circle-3"></div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import axios from 'axios'
import { useRouter, RouterLink } from 'vue-router'

const f = reactive({ name: '', email: '', password: '' })
const showPassword = ref(false)
const loading = ref(false)
const acceptTerms = ref(false)
const router = useRouter()

const passwordStrength = computed(() => {
  const password = f.password
  if (!password) return 0
  
  let strength = 0
  if (password.length >= 6) strength++
  if (password.length >= 8) strength++
  if (/[A-Z]/.test(password)) strength++
  if (/[0-9]/.test(password)) strength++
  if (/[^A-Za-z0-9]/.test(password)) strength++
  
  return strength
})

const passwordStrengthClass = computed(() => {
  const strength = passwordStrength.value
  if (strength <= 1) return 'weak'
  if (strength <= 3) return 'medium'
  return 'strong'
})

const passwordStrengthText = computed(() => {
  const strength = passwordStrength.value
  if (!f.password) return ''
  if (strength <= 1) return 'Débil'
  if (strength <= 3) return 'Media'
  return 'Fuerte'
})

async function submit() {
  loading.value = true
  try {
    await axios.post('/api/auth/register', f)
    await axios.post('/api/auth/login', { email: f.email, password: f.password })
    router.push('/availability')
  } catch (error) {
    console.error('Registration error:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem 1rem;
  position: relative;
  overflow: hidden;
}

.register-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  width: 100%;
  max-width: 450px;
  position: relative;
  z-index: 10;
}

.register-header {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  padding: 3rem 2rem 2rem;
  text-align: center;
}

.brand-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.brand-icon {
  font-size: 3rem;
  margin-bottom: 0.5rem;
  opacity: 0.9;
}

.brand-title {
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.brand-subtitle {
  font-size: 1rem;
  margin: 0;
  opacity: 0.9;
}

.register-body {
  padding: 2.5rem 2rem;
}

.register-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-weight: 600;
  color: #333;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.modern-input {
  border: 2px solid #e1e5e9;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f8f9fa;
}

.modern-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  outline: none;
  background: white;
}

.password-input-container {
  position: relative;
}

.password-input {
  padding-right: 3rem;
}

.password-toggle {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #6c757d;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.password-toggle:hover {
  color: #667eea;
  background: rgba(102, 126, 234, 0.1);
}

.password-strength {
  margin-top: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.strength-bar {
  flex: 1;
  height: 4px;
  background: #e9ecef;
  border-radius: 2px;
  overflow: hidden;
}

.strength-fill {
  height: 100%;
  transition: all 0.3s ease;
  border-radius: 2px;
}

.strength-fill.weak {
  width: 33%;
  background: #dc3545;
}

.strength-fill.medium {
  width: 66%;
  background: #ffc107;
}

.strength-fill.strong {
  width: 100%;
  background: #28a745;
}

.strength-text {
  font-size: 0.8rem;
  font-weight: 600;
  min-width: 60px;
}

.strength-text.weak {
  color: #dc3545;
}

.strength-text.medium {
  color: #ffc107;
}

.strength-text.strong {
  color: #28a745;
}

.terms-section {
  margin: 0.5rem 0;
}

.checkbox-container {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  cursor: pointer;
  font-size: 0.9rem;
  line-height: 1.4;
}

.checkbox-container input[type="checkbox"] {
  display: none;
}

.checkmark {
  width: 20px;
  height: 20px;
  border: 2px solid #e1e5e9;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
  margin-top: 2px;
}

.checkbox-container input[type="checkbox"]:checked + .checkmark {
  background: #667eea;
  border-color: #667eea;
}

.checkbox-container input[type="checkbox"]:checked + .checkmark::after {
  content: '\f00c';
  font-family: 'Font Awesome 5 Free';
  font-weight: 900;
  color: white;
  font-size: 0.7rem;
}

.checkbox-text {
  color: #6c757d;
}

.btn-register {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 1rem 2rem;
  font-weight: 600;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  cursor: pointer;
  margin-top: 1rem;
}

.btn-register:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(79, 172, 254, 0.3);
}

.btn-register:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.register-footer {
  margin-top: 2rem;
  text-align: center;
  padding-top: 1.5rem;
  border-top: 1px solid #e9ecef;
}

.login-link {
  margin: 0;
  color: #6c757d;
  font-size: 0.9rem;
}

.link-primary {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  transition: all 0.3s ease;
}

.link-primary:hover {
  color: #5a6fd8;
  text-decoration: underline;
}

/* Background Decoration */
.background-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  animation: float 6s ease-in-out infinite;
}

.circle-1 {
  width: 200px;
  height: 200px;
  top: 10%;
  left: -5%;
  animation-delay: 0s;
}

.circle-2 {
  width: 150px;
  height: 150px;
  top: 60%;
  right: -5%;
  animation-delay: 2s;
}

.circle-3 {
  width: 100px;
  height: 100px;
  top: 30%;
  right: 20%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
  }
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .register-container {
    padding: 1rem 0.5rem;
  }
  
  .register-card {
    max-width: 100%;
    margin: 0 0.5rem;
  }
  
  .register-header {
    padding: 2rem 1.5rem 1.5rem;
  }
  
  .brand-title {
    font-size: 1.75rem;
  }
  
  .register-body {
    padding: 2rem 1.5rem;
  }
  
  .decoration-circle {
    display: none;
  }
}

@media (max-width: 480px) {
  .register-card {
    border-radius: 15px;
  }
  
  .register-header {
    padding: 1.5rem 1rem;
  }
  
  .register-body {
    padding: 1.5rem 1rem;
  }
  
  .brand-title {
    font-size: 1.5rem;
  }
  
  .brand-icon {
    font-size: 2.5rem;
  }
  
  .checkbox-container {
    font-size: 0.85rem;
  }
}
</style>
