<template>
  <div class="work-container">
    <!-- Header Section -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <i class="fas fa-briefcase"></i>
          Mi Trabajo
        </h1>
        <p class="page-subtitle">Gestiona tus citas y horarios de trabajo</p>
      </div>
    </div>

    <!-- Controls Section -->
    <div class="controls-section">
      <div class="controls-card">
        <div class="controls-header">
          <h3><i class="fas fa-cogs"></i> Panel de Control</h3>
        </div>
        <div class="controls-form">
          <div class="form-group">
            <label class="form-label">
              <i class="fas fa-calendar"></i>
              Fecha
            </label>
            <input 
              type="date" 
              v-model="date" 
              class="form-control modern-input" 
            />
          </div>
          <div class="form-actions">
            <button class="btn btn-search" @click="load">
              <i class="fas fa-search"></i>
              Buscar Citas
            </button>
            <button class="btn btn-not-working" @click="showNotWorkingModal">
              <i class="fas fa-calendar-times"></i>
              No Trabajo Hoy
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Statistics Section -->
    <div class="stats-section" v-if="items.length">
      <div class="stats-grid">
        <div class="stat-card stat-total">
          <div class="stat-icon">
            <i class="fas fa-calendar-check"></i>
          </div>
          <div class="stat-content">
            <h3>{{ items.length }}</h3>
            <p>Total Citas</p>
          </div>
        </div>
        <div class="stat-card stat-pending">
          <div class="stat-icon">
            <i class="fas fa-clock"></i>
          </div>
          <div class="stat-content">
            <h3>{{ pendingCount }}</h3>
            <p>Pendientes</p>
          </div>
        </div>
        <div class="stat-card stat-approved">
          <div class="stat-icon">
            <i class="fas fa-check-circle"></i>
          </div>
          <div class="stat-content">
            <h3>{{ approvedCount }}</h3>
            <p>Aprobadas</p>
          </div>
        </div>
        <div class="stat-card stat-cancelled">
          <div class="stat-icon">
            <i class="fas fa-times-circle"></i>
          </div>
          <div class="stat-content">
            <h3>{{ cancelledCount }}</h3>
            <p>Canceladas</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Results Section -->
    <div class="results-section">
      <!-- No Results -->
      <div v-if="!items.length" class="no-results">
        <div class="no-results-icon">
          <i class="fas fa-calendar-times"></i>
        </div>
        <h3>Sin turnos programados</h3>
        <p>No tienes citas para la fecha seleccionada</p>
      </div>

      <!-- Appointments List -->
      <div v-else class="appointments-grid">
        <div 
          v-for="r in items" 
          :key="r.id"
          class="appointment-card"
          :class="getCardClass(r.status)"
        >
          <div class="card-header">
            <div class="appointment-time">
              <i class="fas fa-clock"></i>
              <span>{{ r.start_time?.slice(0,5) }} - {{ r.end_time?.slice(0,5) }}</span>
            </div>
            <div class="appointment-status">
              <span class="status-badge" :class="getStatusClass(r.status)">
                <i :class="getStatusIcon(r.status)"></i>
                {{ getStatusText(r.status) }}
              </span>
            </div>
          </div>

          <div class="card-body">
            <div class="client-info">
              <div class="client-avatar">
                <i class="fas fa-user-circle"></i>
              </div>
              <div class="client-details">
                <h4 class="client-name">{{ r.client?.name || 'Cliente no especificado' }}</h4>
                <p class="service-name">{{ r.service?.name }}</p>
              </div>
            </div>

            <div class="appointment-details" v-if="r.notes">
              <div class="detail-section">
                <h5 class="detail-title">
                  <i class="fas fa-sticky-note"></i>
                  Notas
                </h5>
                <p class="detail-content">{{ r.notes }}</p>
              </div>
            </div>

            <div class="card-actions">
              <button 
                v-if="r.status === 'pending'" 
                class="btn btn-approve" 
                @click="showUpdateModal(r, 'approved')"
              >
                <i class="fas fa-check"></i>
                Aprobar
              </button>
              <button 
                v-if="r.status !== 'cancelled'" 
                class="btn btn-cancel" 
                @click="showUpdateModal(r, 'cancelled')"
              >
                <i class="fas fa-times"></i>
                Cancelar
              </button>
              <button 
                v-if="r.status === 'approved'" 
                class="btn btn-complete" 
                @click="showUpdateModal(r, 'completed')"
              >
                <i class="fas fa-star"></i>
                Completar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Update Status Modal -->
    <div v-if="updateModal.show" class="modal-overlay">
      <div class="modal-card">
        <div class="modal-header" :class="getModalHeaderClass(updateModal.status)">
          <h3>
            <i :class="getStatusIcon(updateModal.status)"></i>
            {{ getModalTitle(updateModal.status) }}
          </h3>
          <button class="btn-close" @click="updateModal.show = false">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="modal-body">
          <p>{{ getModalMessage(updateModal.status) }}</p>
          <div class="appointment-summary" v-if="updateModal.appointment">
            <div class="summary-item">
              <i class="fas fa-user"></i>
              <span>{{ updateModal.appointment.client?.name }}</span>
            </div>
            <div class="summary-item">
              <i class="fas fa-spa"></i>
              <span>{{ updateModal.appointment.service?.name }}</span>
            </div>
            <div class="summary-item">
              <i class="fas fa-clock"></i>
              <span>{{ updateModal.appointment.start_time?.slice(0,5) }} - {{ updateModal.appointment.end_time?.slice(0,5) }}</span>
            </div>
          </div>
        </div>

        <div class="modal-actions">
          <button class="btn btn-secondary" @click="updateModal.show = false">
            <i class="fas fa-arrow-left"></i>
            Cancelar
          </button>
          <button class="btn" :class="getModalButtonClass(updateModal.status)" @click="confirmUpdate">
            <i class="fas fa-check"></i>
            Confirmar
          </button>
        </div>
      </div>
    </div>

    <!-- Not Working Modal -->
    <div v-if="notWorkingModal.show" class="modal-overlay">
      <div class="modal-card">
        <div class="modal-header modal-header-warning">
          <h3>
            <i class="fas fa-exclamation-triangle"></i>
            Marcar como No Disponible
          </h3>
          <button class="btn-close" @click="notWorkingModal.show = false">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="modal-body">
          <p>¿Estás seguro de que no trabajarás el día <strong>{{ formatDate(date) }}</strong>?</p>
          <p class="warning-text">Esta acción marcará el día como no disponible para nuevas citas.</p>
        </div>

        <div class="modal-actions">
          <button class="btn btn-secondary" @click="notWorkingModal.show = false">
            <i class="fas fa-arrow-left"></i>
            Cancelar
          </button>
          <button class="btn btn-warning" @click="confirmNotWorking">
            <i class="fas fa-check"></i>
            Confirmar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref, reactive, computed } from 'vue'

const date = ref(new Date().toISOString().slice(0,10))
const items = ref([])

const updateModal = reactive({
  show: false,
  appointment: null,
  status: null
})

const notWorkingModal = reactive({
  show: false
})

// Computed properties for statistics
const pendingCount = computed(() => items.value.filter(item => item.status === 'pending').length)
const approvedCount = computed(() => items.value.filter(item => item.status === 'approved').length)
const cancelledCount = computed(() => items.value.filter(item => item.status === 'cancelled').length)

function getStatusClass(status) {
  const classes = {
    'approved': 'status-approved',
    'pending': 'status-pending',
    'cancelled': 'status-cancelled',
    'completed': 'status-completed'
  }
  return classes[status] || 'status-pending'
}

function getStatusIcon(status) {
  const icons = {
    'approved': 'fas fa-check-circle',
    'pending': 'fas fa-clock',
    'cancelled': 'fas fa-times-circle',
    'completed': 'fas fa-star'
  }
  return icons[status] || 'fas fa-clock'
}

function getStatusText(status) {
  const texts = {
    'approved': 'Aprobada',
    'pending': 'Pendiente',
    'cancelled': 'Cancelada',
    'completed': 'Completada'
  }
  return texts[status] || 'Pendiente'
}

function getCardClass(status) {
  return `card-${status}`
}

function getModalHeaderClass(status) {
  const classes = {
    'approved': 'modal-header-success',
    'cancelled': 'modal-header-danger',
    'completed': 'modal-header-info'
  }
  return classes[status] || 'modal-header-primary'
}

function getModalButtonClass(status) {
  const classes = {
    'approved': 'btn-success',
    'cancelled': 'btn-danger',
    'completed': 'btn-info'
  }
  return classes[status] || 'btn-primary'
}

function getModalTitle(status) {
  const titles = {
    'approved': 'Aprobar Cita',
    'cancelled': 'Cancelar Cita',
    'completed': 'Completar Cita'
  }
  return titles[status] || 'Actualizar Estado'
}

function getModalMessage(status) {
  const messages = {
    'approved': '¿Confirmas que deseas aprobar esta cita?',
    'cancelled': '¿Estás seguro de que deseas cancelar esta cita?',
    'completed': '¿Confirmas que esta cita ha sido completada exitosamente?'
  }
  return messages[status] || 'Confirma la acción'
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function showUpdateModal(appointment, status) {
  updateModal.appointment = appointment
  updateModal.status = status
  updateModal.show = true
}

function showNotWorkingModal() {
  notWorkingModal.show = true
}

async function confirmUpdate() {
  if (!updateModal.appointment || !updateModal.status) return
  
  try {
    await axios.patch(`/api/reservations/${updateModal.appointment.id}/status`, { 
      status: updateModal.status 
    })
    updateModal.show = false
    updateModal.appointment = null
    updateModal.status = null
    await load()
  } catch (error) {
    console.error('Error updating appointment:', error)
  }
}

async function confirmNotWorking() {
  try {
    await axios.post('/api/work-days', { 
      date: date.value, 
      is_working: false 
    })
    notWorkingModal.show = false
    await load()
  } catch (error) {
    console.error('Error marking as not working:', error)
  }
}

async function load() {
  try {
    const { data } = await axios.get('/api/reservations', { 
      params: { date: date.value } 
    })
    items.value = data.data || data
  } catch (error) {
    console.error('Error loading appointments:', error)
    items.value = []
  }
}

load()
</script>

<style scoped>
.work-container {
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

/* Controls Section */
.controls-section {
  margin-bottom: 3rem;
}

.controls-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.controls-header {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  padding: 1.5rem 2rem;
}

.controls-header h3 {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.3rem;
}

.controls-form {
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1.5rem;
  align-items: end;
}

@media (max-width: 768px) {
  .controls-form {
    grid-template-columns: 1fr;
  }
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
  border-radius: 10px;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;
}

.modern-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  outline: none;
}

.form-actions {
  display: flex;
  gap: 1rem;
}

@media (max-width: 768px) {
  .form-actions {
    flex-direction: column;
  }
}

.btn-search {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  border: none;
  border-radius: 10px;
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  cursor: pointer;
  white-space: nowrap;
}

.btn-search:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(79, 172, 254, 0.4);
}

.btn-not-working {
  background: linear-gradient(135deg, #ffc107 0%, #ff8c00 100%);
  color: white;
  border: none;
  border-radius: 10px;
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  cursor: pointer;
  white-space: nowrap;
}

.btn-not-working:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(255, 193, 7, 0.4);
}

/* Statistics Section */
.stats-section {
  margin-bottom: 3rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.stat-icon {
  font-size: 2.5rem;
  padding: 1rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-total .stat-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.stat-pending .stat-icon {
  background: linear-gradient(135deg, #ffc107 0%, #ff8c00 100%);
  color: white;
}

.stat-approved .stat-icon {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
}

.stat-cancelled .stat-icon {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
}

.stat-content h3 {
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
  color: #333;
}

.stat-content p {
  margin: 0;
  color: #6c757d;
  font-weight: 500;
}

/* No Results */
.no-results {
  text-align: center;
  padding: 4rem 2rem;
  color: #6c757d;
}

.no-results-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.no-results h3 {
  margin-bottom: 0.5rem;
  color: #495057;
}

/* Appointments Grid */
.appointments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
}

@media (max-width: 480px) {
  .appointments-grid {
    grid-template-columns: 1fr;
  }
}

.appointment-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  border-left: 4px solid #667eea;
}

.appointment-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.appointment-card.card-approved {
  border-left-color: #28a745;
}

.appointment-card.card-pending {
  border-left-color: #ffc107;
}

.appointment-card.card-cancelled {
  border-left-color: #dc3545;
  opacity: 0.8;
}

.appointment-card.card-completed {
  border-left-color: #17a2b8;
}

.card-header {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.appointment-time {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: #333;
  font-size: 1.1rem;
}

.status-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.85rem;
}

.status-approved {
  background: #d4edda;
  color: #155724;
}

.status-pending {
  background: #fff3cd;
  color: #856404;
}

.status-cancelled {
  background: #f8d7da;
  color: #721c24;
}

.status-completed {
  background: #d1ecf1;
  color: #0c5460;
}

.card-body {
  padding: 1.5rem;
}

.client-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.client-avatar {
  font-size: 2.5rem;
  color: #667eea;
}

.client-name {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: #333;
}

.service-name {
  margin: 0;
  color: #6c757d;
  font-size: 0.9rem;
}

.appointment-details {
  margin-bottom: 1.5rem;
}

.detail-section {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.detail-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: #495057;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.detail-content {
  margin: 0;
  color: #6c757d;
  font-size: 0.9rem;
}

.card-actions {
  border-top: 1px solid #e9ecef;
  padding-top: 1rem;
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.btn-approve {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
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
}

.btn-approve:hover {
  transform: translateY(-1px);
  box-shadow: 0 3px 10px rgba(40, 167, 69, 0.3);
}

.btn-cancel {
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
}

.btn-cancel:hover {
  background: #c82333;
  transform: translateY(-1px);
}

.btn-complete {
  background: linear-gradient(135deg, #17a2b8 0%, #138496 100%);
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
}

.btn-complete:hover {
  transform: translateY(-1px);
  box-shadow: 0 3px 10px rgba(23, 162, 184, 0.3);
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

.modal-header-success {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
}

.modal-header-danger {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
}

.modal-header-info {
  background: linear-gradient(135deg, #17a2b8 0%, #138496 100%);
}

.modal-header-warning {
  background: linear-gradient(135deg, #ffc107 0%, #ff8c00 100%);
}

.modal-header-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
  color: #856404;
  font-style: italic;
  font-size: 0.95rem !important;
}

.appointment-summary {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.summary-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  color: #333;
}

.summary-item:last-child {
  margin-bottom: 0;
}

.summary-item i {
  color: #667eea;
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

.btn-success {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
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

.btn-success:hover {
  transform: translateY(-1px);
  box-shadow: 0 5px 15px rgba(40, 167, 69, 0.4);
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

.btn-info {
  background: linear-gradient(135deg, #17a2b8 0%, #138496 100%);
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

.btn-info:hover {
  transform: translateY(-1px);
  box-shadow: 0 5px 15px rgba(23, 162, 184, 0.4);
}

.btn-warning {
  background: linear-gradient(135deg, #ffc107 0%, #ff8c00 100%);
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

.btn-warning:hover {
  transform: translateY(-1px);
  box-shadow: 0 5px 15px rgba(255, 193, 7, 0.4);
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .work-container {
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
  
  .controls-form {
    padding: 1.5rem;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .appointments-grid {
    grid-template-columns: 1fr;
  }
  
  .card-actions {
    flex-direction: column;
  }
  
  .modal-actions {
    flex-direction: column;
  }
  
  .modal-overlay {
    padding: 0.5rem;
  }
}
</style>
