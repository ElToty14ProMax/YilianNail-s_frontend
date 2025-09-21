<template>
  <div class="reservations-container">
    <!-- Header Section -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <i class="fas fa-bookmark"></i>
          Mis Reservas
        </h1>
        <p class="page-subtitle">Gestiona y revisa todas tus citas programadas</p>
      </div>
    </div>

    <!-- Search Filters -->
    <div class="search-section">
      <div class="search-card">
        <div class="search-header">
          <h3><i class="fas fa-filter"></i> Filtrar Reservas</h3>
        </div>
        <div class="search-form">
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
          <div class="form-group">
            <button class="btn btn-search" @click="load">
              <i class="fas fa-search"></i>
              Buscar Reservas
            </button>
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
        <h3>No hay reservaciones</h3>
        <p>No tienes citas programadas para la fecha seleccionada</p>
      </div>

      <!-- Reservations List -->
      <div v-else class="reservations-grid">
        <div 
          v-for="r in items" 
          :key="r.id"
          class="reservation-card"
          :class="getCardClass(r.status)"
        >
          <div class="card-header">
            <div class="reservation-status">
              <span class="status-badge" :class="getStatusClass(r.status)">
                <i :class="getStatusIcon(r.status)"></i>
                {{ getStatusText(r.status) }}
              </span>
            </div>
            <div class="reservation-id">
              #{{ r.id }}
            </div>
          </div>

          <div class="card-body">
            <div class="reservation-info">
              <div class="info-section">
                <h4 class="section-title">
                  <i class="fas fa-calendar-alt"></i>
                  Fecha y Hora
                </h4>
                <div class="info-content">
                  <div class="date-time">
                    <span class="date">{{ formatDate(r.date) }}</span>
                    <span class="time">{{ r.start_time?.slice(0,5) }} - {{ r.end_time?.slice(0,5) }}</span>
                  </div>
                </div>
              </div>

              <div class="info-section">
                <h4 class="section-title">
                  <i class="fas fa-spa"></i>
                  Servicio
                </h4>
                <div class="info-content">
                  <span class="service-name">{{ r.service?.name }}</span>
                </div>
              </div>

              <div class="info-section">
                <h4 class="section-title">
                  <i class="fas fa-user-circle"></i>
                  Manicurista
                </h4>
                <div class="info-content">
                  <span class="manicurist-name">{{ r.manicurist?.name }}</span>
                </div>
              </div>

              <div v-if="r.notes" class="info-section">
                <h4 class="section-title">
                  <i class="fas fa-sticky-note"></i>
                  Notas
                </h4>
                <div class="info-content">
                  <span class="notes">{{ r.notes }}</span>
                </div>
              </div>
            </div>

            <div class="card-actions" v-if="r.status !== 'cancelled'">
              <button 
                class="btn btn-cancel" 
                @click="showCancelModal(r)"
                :disabled="r.status === 'cancelled'"
              >
                <i class="fas fa-times"></i>
                Cancelar Cita
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Cancel Confirmation Modal -->
    <div v-if="cancelModal.show" class="modal-overlay">
      <div class="modal-card">
        <div class="modal-header">
          <h3>
            <i class="fas fa-exclamation-triangle"></i>
            Confirmar Cancelación
          </h3>
          <button class="btn-close" @click="cancelModal.show = false">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="modal-body">
          <p>¿Estás seguro de que deseas cancelar esta reserva?</p>
          <div class="reservation-details" v-if="cancelModal.reservation">
            <div class="detail-item">
              <i class="fas fa-calendar"></i>
              <span>{{ formatDate(cancelModal.reservation.date) }}</span>
            </div>
            <div class="detail-item">
              <i class="fas fa-clock"></i>
              <span>{{ cancelModal.reservation.start_time?.slice(0,5) }} - {{ cancelModal.reservation.end_time?.slice(0,5) }}</span>
            </div>
            <div class="detail-item">
              <i class="fas fa-spa"></i>
              <span>{{ cancelModal.reservation.service?.name }}</span>
            </div>
          </div>
        </div>

        <div class="modal-actions">
          <button class="btn btn-secondary" @click="cancelModal.show = false">
            <i class="fas fa-arrow-left"></i>
            Volver
          </button>
          <button class="btn btn-danger" @click="confirmCancel">
            <i class="fas fa-check"></i>
            Confirmar Cancelación
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref, reactive } from 'vue'

const date = ref('')
const items = ref([])

const cancelModal = reactive({
  show: false,
  reservation: null
})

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
    'approved': 'Confirmada',
    'pending': 'Pendiente',
    'cancelled': 'Cancelada',
    'completed': 'Completada'
  }
  return texts[status] || 'Pendiente'
}

function getCardClass(status) {
  return `card-${status}`
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = dateStr.slice(0, 10)
  return new Date(date).toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function showCancelModal(reservation) {
  cancelModal.reservation = reservation
  cancelModal.show = true
}

async function confirmCancel() {
  if (!cancelModal.reservation) return
  
  try {
    await axios.patch(`/api/reservations/${cancelModal.reservation.id}/status`, { 
      status: 'cancelled' 
    })
    cancelModal.show = false
    cancelModal.reservation = null
    await load()
  } catch (error) {
    console.error('Error cancelling reservation:', error)
  }
}

async function load() {
  try {
    const { data } = await axios.get('/api/reservations', { 
      params: { date: date.value || undefined } 
    })
    items.value = data.data || data
  } catch (error) {
    console.error('Error loading reservations:', error)
    items.value = []
  }
}

load()
</script>

<style scoped>
.reservations-container {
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

/* Search Section */
.search-section {
  margin-bottom: 3rem;
}

.search-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.search-header {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  padding: 1.5rem 2rem;
}

.search-header h3 {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.3rem;
}

.search-form {
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1.5rem;
  align-items: end;
}

@media (max-width: 768px) {
  .search-form {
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

.btn-search {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  border: none;
  border-radius: 10px;
  padding: 0.75rem 2rem;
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

/* Reservations Grid */
.reservations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
}

@media (max-width: 480px) {
  .reservations-grid {
    grid-template-columns: 1fr;
  }
}

.reservation-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  border-left: 4px solid #667eea;
}

.reservation-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.reservation-card.card-approved {
  border-left-color: #28a745;
}

.reservation-card.card-pending {
  border-left-color: #ffc107;
}

.reservation-card.card-cancelled {
  border-left-color: #dc3545;
  opacity: 0.8;
}

.reservation-card.card-completed {
  border-left-color: #17a2b8;
}

.card-header {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.reservation-id {
  font-size: 0.9rem;
  color: #6c757d;
  font-weight: 500;
}

.card-body {
  padding: 1.5rem;
}

.reservation-info {
  margin-bottom: 1.5rem;
}

.info-section {
  margin-bottom: 1.5rem;
}

.info-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: #495057;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.info-content {
  padding-left: 1.5rem;
}

.date-time {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.date {
  font-weight: 600;
  color: #333;
  font-size: 1rem;
}

.time {
  color: #667eea;
  font-weight: 500;
  font-size: 0.9rem;
}

.service-name, .manicurist-name {
  font-weight: 500;
  color: #333;
  font-size: 1rem;
}

.notes {
  color: #6c757d;
  font-style: italic;
  font-size: 0.9rem;
}

.card-actions {
  border-top: 1px solid #e9ecef;
  padding-top: 1rem;
  display: flex;
  justify-content: flex-end;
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
}

.btn-cancel:hover:not(:disabled) {
  background: #c82333;
  transform: translateY(-1px);
}

.btn-cancel:disabled {
  opacity: 0.5;
  cursor: not-allowed;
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
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.reservation-details {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #dc3545;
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

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .reservations-container {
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
  
  .search-form {
    padding: 1.5rem;
  }
  
  .reservations-grid {
    grid-template-columns: 1fr;
  }
  
  .modal-actions {
    flex-direction: column;
  }
  
  .modal-overlay {
    padding: 0.5rem;
  }
}
</style>
