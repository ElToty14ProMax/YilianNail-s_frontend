<template>
  <div class="services-container">
    <!-- Header Section -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <i class="fas fa-spa"></i>
          Gestión de Servicios
        </h1>
        <p class="page-subtitle">Administra los servicios que ofreces a tus clientes</p>
      </div>
    </div>

    <!-- Info Banner -->
    <div class="info-banner">
      <div class="banner-icon">
        <i class="fas fa-lightbulb"></i>
      </div>
      <div class="banner-content">
        <h4>Crea tus Servicios</h4>
        <p>Define los tratamientos que tus clientes podrán reservar en línea</p>
      </div>
    </div>

    <!-- Create Service Form -->
    <div class="form-section">
      <div class="form-card">
        <div class="form-header">
          <h3>
            <i class="fas fa-plus-circle"></i>
            {{ editingService ? 'Editar Servicio' : 'Crear Nuevo Servicio' }}
          </h3>
        </div>
        
        <form @submit.prevent="save" class="service-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">
                <i class="fas fa-tag"></i>
                Nombre del Servicio
              </label>
              <input 
                v-model="form.name" 
                class="form-control modern-input" 
                placeholder="Ej: Manicura Clásica"
                required 
              />
            </div>
            
            <div class="form-group">
              <label class="form-label">
                <i class="fas fa-list"></i>
                Categoría
              </label>
              <select v-model="form.category" class="form-select modern-select" required>
                <option value="hands">👋 Manos</option>
                <option value="feet">🦶 Pies</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">
                <i class="fas fa-clock"></i>
                Duración (minutos)
              </label>
              <input 
                v-model.number="form.duration_minutes" 
                type="number" 
                min="15" 
                max="300"
                step="15"
                class="form-control modern-input" 
                placeholder="60"
                required
              />
            </div>
            <div class="form-group">
              <!-- Empty space for alignment -->
            </div>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-save" :disabled="loading">
              <i v-if="loading" class="fas fa-spinner fa-spin"></i>
              <i v-else class="fas fa-save"></i>
              {{ loading ? 'Guardando...' : (editingService ? 'Actualizar' : 'Guardar Servicio') }}
            </button>
            <button 
              v-if="editingService" 
              type="button" 
              class="btn btn-cancel" 
              @click="cancelEdit"
            >
              <i class="fas fa-times"></i>
              Cancelar
            </button>
            <button type="button" class="btn btn-reset" @click="resetForm">
              <i class="fas fa-undo"></i>
              Limpiar
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Services List -->
    <div class="services-section">
      <div class="section-header">
        <h3>
          <i class="fas fa-list"></i>
          Servicios Registrados
          <span class="services-count">{{ items.length }}</span>
        </h3>
      </div>

      <!-- No Services -->
      <div v-if="!items.length" class="no-services">
        <div class="no-services-icon">
          <i class="fas fa-spa"></i>
        </div>
        <h4>Aún no tienes servicios</h4>
        <p>Usa el formulario de arriba para crear tu primer servicio</p>
      </div>

      <!-- Services Grid -->
      <div v-else class="services-grid">
        <div 
          v-for="service in items" 
          :key="service.id"
          class="service-card"
          :class="getCategoryClass(service.category)"
        >
          <div class="card-header">
            <div class="service-category">
              <i :class="getCategoryIcon(service.category)"></i>
              <span>{{ getCategoryText(service.category) }}</span>
            </div>
            <div class="service-duration">
              <i class="fas fa-clock"></i>
              <span>{{ service.duration_minutes }}min</span>
            </div>
          </div>

          <div class="card-body">
            <h4 class="service-name">{{ service.name }}</h4>
            <div class="service-meta">
              <div class="meta-item">
                <i class="fas fa-calendar-alt"></i>
                <span>Disponible para reservas</span>
              </div>
            </div>
          </div>

          <div class="card-actions">
            <button class="btn btn-edit" @click="editService(service)">
              <i class="fas fa-edit"></i>
              Editar
            </button>
            <button class="btn btn-delete" @click="showDeleteModal(service)">
              <i class="fas fa-trash"></i>
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div v-if="deleteModal.show" class="modal-overlay">
      <div class="modal-card">
        <div class="modal-header modal-header-danger">
          <h3>
            <i class="fas fa-exclamation-triangle"></i>
            Confirmar Eliminación
          </h3>
          <button class="btn-close" @click="deleteModal.show = false">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="modal-body">
          <p>¿Estás seguro de que deseas eliminar este servicio?</p>
          <div class="service-details" v-if="deleteModal.service">
            <div class="detail-item">
              <i class="fas fa-tag"></i>
              <span>{{ deleteModal.service.name }}</span>
            </div>
            <div class="detail-item">
              <i :class="getCategoryIcon(deleteModal.service.category)"></i>
              <span>{{ getCategoryText(deleteModal.service.category) }}</span>
            </div>
            <div class="detail-item">
              <i class="fas fa-clock"></i>
              <span>{{ deleteModal.service.duration_minutes }} minutos</span>
            </div>
          </div>
          <p class="warning-text">Esta acción no se puede deshacer.</p>
        </div>

        <div class="modal-actions">
          <button class="btn btn-secondary" @click="deleteModal.show = false">
            <i class="fas fa-arrow-left"></i>
            Cancelar
          </button>
          <button class="btn btn-danger" @click="confirmDelete">
            <i class="fas fa-trash"></i>
            Eliminar Servicio
          </button>
        </div>
      </div>
    </div>

    <!-- Success Message -->
    <div v-if="showSuccess" class="success-message">
      <div class="success-content">
        <i class="fas fa-check-circle"></i>
        <span>{{ successMessage }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { reactive, ref } from 'vue'

const items = ref([])
const form = reactive({ 
  name: '', 
  category: 'hands', 
  duration_minutes: 60, 
  is_active: true 
})

const loading = ref(false)
const showSuccess = ref(false)
const successMessage = ref('')
const editingService = ref(null)

const deleteModal = reactive({
  show: false,
  service: null
})

function getCategoryClass(category) {
  return `category-${category}`
}

function getCategoryIcon(category) {
  return category === 'hands' ? 'fas fa-hand-paper' : 'fas fa-shoe-prints'
}

function getCategoryText(category) {
  return category === 'hands' ? 'Manos' : 'Pies'
}

function resetForm() {
  form.name = ''
  form.category = 'hands'
  form.duration_minutes = 60
  form.is_active = true
  editingService.value = null
}

function editService(service) {
  form.name = service.name
  form.category = service.category
  form.duration_minutes = service.duration_minutes
  form.is_active = service.is_active
  editingService.value = service
  
  // Scroll to form
  document.querySelector('.form-section').scrollIntoView({ 
    behavior: 'smooth' 
  })
}

function cancelEdit() {
  resetForm()
}

function showDeleteModal(service) {
  deleteModal.service = service
  deleteModal.show = true
}

function showSuccessMessage(message) {
  successMessage.value = message
  showSuccess.value = true
  setTimeout(() => {
    showSuccess.value = false
  }, 3000)
}

async function load() {
  try {
    const { data } = await axios.get('/api/services')
    items.value = data.data || data
  } catch (error) {
    console.error('Error loading services:', error)
  }
}

async function save() {
  loading.value = true
  try {
    if (editingService.value) {
      await axios.put(`/api/services/${editingService.value.id}`, form)
      showSuccessMessage('Servicio actualizado exitosamente')
    } else {
      await axios.post('/api/services', form)
      showSuccessMessage('Servicio creado exitosamente')
    }
    resetForm()
    await load()
  } catch (error) {
    console.error('Error saving service:', error)
  } finally {
    loading.value = false
  }
}

async function confirmDelete() {
  if (!deleteModal.service) return
  
  try {
    await axios.delete(`/api/services/${deleteModal.service.id}`)
    deleteModal.show = false
    deleteModal.service = null
    showSuccessMessage('Servicio eliminado exitosamente')
    await load()
  } catch (error) {
    console.error('Error deleting service:', error)
  }
}

load()
</script>

<style scoped>
.services-container {
  max-width: 1200px;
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
  margin-bottom: 4rem;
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

.service-form {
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
  flex-wrap: wrap;
}

.btn-save {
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

.btn-save:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(40, 167, 69, 0.3);
}

.btn-save:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-cancel {
  background: #dc3545;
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

.btn-cancel:hover {
  background: #c82333;
  transform: translateY(-2px);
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

/* Services Section */
.services-section {
  margin-bottom: 3rem;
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

.services-count {
  background: #667eea;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-left: 0.5rem;
}

/* No Services */
.no-services {
  text-align: center;
  padding: 4rem 2rem;
  color: #6c757d;
}

.no-services-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
  opacity: 0.5;
}

.no-services h4 {
  margin-bottom: 0.5rem;
  color: #495057;
  font-size: 1.5rem;
}

.no-services p {
  font-size: 1.1rem;
}

/* Services Grid */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.service-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  border-left: 4px solid #667eea;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.service-card.category-hands {
  border-left-color: #4facfe;
}

.service-card.category-feet {
  border-left-color: #f093fb;
}

.card-header {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.service-category {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: #495057;
}

.service-duration {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #667eea;
  font-weight: 500;
  background: rgba(102, 126, 234, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 20px;
}

.card-body {
  padding: 1.5rem;
}

.service-name {
  font-size: 1.3rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1rem;
}

.service-meta {
  margin-bottom: 1rem;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #6c757d;
  font-size: 0.9rem;
}

.meta-item i {
  color: #28a745;
}

.card-actions {
  padding: 1rem 1.5rem;
  border-top: 1px solid #e9ecef;
  display: flex;
  gap: 0.75rem;
}

.btn-edit {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  font-size: 0.9rem;
  font-weight: 500;
  flex: 1;
  justify-content: center;
}

.btn-edit:hover {
  transform: translateY(-1px);
  box-shadow: 0 3px 10px rgba(79, 172, 254, 0.3);
}

.btn-delete {
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  font-size: 0.9rem;
  font-weight: 500;
  flex: 1;
  justify-content: center;
}

.btn-delete:hover {
  background: #c82333;
  transform: translateY(-1px);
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

.modal-card {
  background: white;
  border-radius: 15px;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.modal-header {
  color: white;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header-danger {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
}

.modal-header h3 {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-close {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 50%;
  transition: background 0.3s ease;
}

.btn-close:hover {
  background: rgba(255, 255, 255, 0.2);
}

.modal-body {
  padding: 2rem;
}

.modal-body p {
  margin-bottom: 1.5rem;
  color: #495057;
  font-size: 1.1rem;
}

.warning-text {
  color: #dc3545;
  font-weight: 600;
  font-size: 0.95rem !important;
  margin-top: 1rem !important;
}

.service-details {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #dc3545;
  margin-bottom: 1rem;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  color: #333;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.detail-item i {
  color: #dc3545;
  width: 20px;
}

.modal-actions {
  padding: 1.5rem 2rem;
  border-top: 1px solid #e9ecef;
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}

.btn-secondary {
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: #5a6268;
  transform: translateY(-1px);
}

.btn-danger {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  font-weight: 600;
}

.btn-danger:hover {
  transform: translateY(-1px);
  box-shadow: 0 5px 15px rgba(220, 53, 69, 0.4);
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

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .services-container {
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
  
  .service-form {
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
  
  .btn-save, .btn-cancel, .btn-reset {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
  
  .services-grid {
    grid-template-columns: 1fr;
  }
  
  .card-actions {
    flex-direction: column;
  }
  
  .modal-actions {
    flex-direction: column;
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
  
  .service-form {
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
  
  .services-grid {
    grid-template-columns: 1fr;
  }
  
  .service-card {
    margin: 0 0.5rem;
  }
}
</style>
