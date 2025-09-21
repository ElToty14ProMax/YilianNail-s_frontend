<template>
  <div class="availability-container">
    <!-- Header Section -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <i class="fas fa-calendar-alt"></i>
          Disponibilidad de Citas
        </h1>
        <p class="page-subtitle">Encuentra el horario perfecto para tu cita de manicura</p>
      </div>
    </div>

    <!-- Search Filters -->
    <div class="search-section">
      <div class="search-card">
        <div class="search-header">
          <h3><i class="fas fa-search"></i> Buscar Disponibilidad</h3>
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
            <label class="form-label">
              <i class="fas fa-tags"></i>
              Categoría
            </label>
            <select v-model="category" class="form-select modern-select">
              <option value="">Todas las categorías</option>
              <option value="hands">👋 Manos</option>
              <option value="feet">🦶 Pies</option>
            </select>
          </div>
          <div class="form-group">
            <button class="btn btn-search" @click="load">
              <i class="fas fa-search"></i>
              Buscar Citas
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
        <h3>No hay turnos disponibles</h3>
        <p>Intenta con otra fecha o categoría diferente</p>
      </div>

      <!-- Available Appointments -->
      <div v-else class="appointments-grid">
        <div 
          v-for="it in items" 
          :key="it.manicurist.id"
          class="manicurist-card"
        >
          <div class="card-header">
            <div class="manicurist-info">
              <div class="manicurist-avatar">
                <i class="fas fa-user-circle"></i>
              </div>
              <div class="manicurist-details">
                <h4 class="manicurist-name">{{ it.manicurist.name }}</h4>
                <span class="manicurist-specialty">{{ it.manicurist.specialty }}</span>
              </div>
            </div>
          </div>

          <div class="card-body">
            <div class="services-section">
              <h5 class="section-title">
                <i class="fas fa-spa"></i>
                Servicios Disponibles
              </h5>
              <div class="services-list">
                <div 
                  v-for="s in it.services" 
                  :key="s.id"
                  class="service-item"
                >
                  <span class="service-name">{{ s.name }}</span>
                  <div class="service-meta">
                    <span class="service-category">{{ s.category }}</span>
                    <span class="service-duration">{{ s.duration_minutes }}min</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="slots-section">
              <h5 class="section-title">
                <i class="fas fa-clock"></i>
                Horarios Disponibles
              </h5>
              <div class="time-slots">
                <button 
                  v-for="slot in it.slots" 
                  :key="slot.start"
                  class="time-slot"
                  :class="{ 'selected': selected?.slot?.start === slot.start }"
                  @click="selectSlot(it, slot)"
                >
                  <i class="fas fa-clock"></i>
                  {{ slot.start }} - {{ slot.end }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Reservation Form -->
    <div v-if="selected" class="reservation-section">
      <div class="reservation-card">
        <div class="reservation-header">
          <h3>
            <i class="fas fa-bookmark"></i>
            Confirmar Reserva
          </h3>
          <button class="btn-close" @click="selected = null">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="reservation-summary">
          <div class="summary-item">
            <i class="fas fa-user"></i>
            <span>{{ selected.manicurist.name }}</span>
          </div>
          <div class="summary-item">
            <i class="fas fa-clock"></i>
            <span>{{ selected.slot.start }} - {{ selected.slot.end }}</span>
          </div>
          <div class="summary-item">
            <i class="fas fa-calendar"></i>
            <span>{{ formatDate(date) }}</span>
          </div>
        </div>

        <div class="reservation-form">
          <div class="form-group">
            <label class="form-label">
              <i class="fas fa-spa"></i>
              Servicio
            </label>
            <select v-model="serviceId" class="form-select modern-select">
              <option v-for="s in selected.services" :value="s.id" :key="s.id">
                {{ s.name }} ({{ s.duration_minutes }}min)
              </option>
            </select>
          </div>
          
          <div class="form-group">
            <label class="form-label">
              <i class="fas fa-sticky-note"></i>
              Notas adicionales
            </label>
            <textarea 
              v-model="notes" 
              class="form-control modern-textarea"
              placeholder="Escribe cualquier solicitud especial o comentario..."
              rows="3"
            ></textarea>
          </div>

          <div class="form-actions">
            <button class="btn btn-cancel" @click="selected = null">
              <i class="fas fa-times"></i>
              Cancelar
            </button>
            <button class="btn btn-confirm" @click="reserve">
              <i class="fas fa-check"></i>
              Confirmar Reserva
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref } from 'vue'

const date = ref(new Date().toISOString().slice(0,10))
const category = ref('')
const items = ref([])

const selected = ref(null)
const serviceId = ref(null)
const notes = ref('')

async function load(){
  const { data } = await axios.get('/api/availability', { 
    params: { date: date.value, category: category.value || undefined } 
  })
  items.value = (data.data?.availability || data.availability || []).map(x => ({
    manicurist: x.manicurist,
    slots: x.slots,
    services: x.services || []
  }))
}

function selectSlot(it, slot){
  selected.value = { manicurist: it.manicurist, slot, services: it.services }
  serviceId.value = it.services[0]?.id || null
}

async function reserve(){
  if (!selected.value || !serviceId.value) return
  await axios.post('/api/reservations', {
    manicurist_id: selected.value.manicurist.id,
    service_id: serviceId.value,
    date: date.value,
    start_time: selected.value.slot.start.slice(0,5),
    notes: notes.value
  })
  selected.value = null
  await load()
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

load()
</script>

<style scoped>
.availability-container {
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
  grid-template-columns: 1fr 1fr auto;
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

.modern-input, .modern-select, .modern-textarea {
  border: 2px solid #e1e5e9;
  border-radius: 10px;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;
}

.modern-input:focus, .modern-select:focus, .modern-textarea:focus {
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

.manicurist-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
}

.manicurist-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.card-header {
  background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
  padding: 1.5rem;
}

.manicurist-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.manicurist-avatar {
  font-size: 2.5rem;
  color: #667eea;
}

.manicurist-name {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 700;
  color: #333;
}

.manicurist-specialty {
  color: #666;
  font-size: 0.9rem;
  background: rgba(255, 255, 255, 0.7);
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  display: inline-block;
  margin-top: 0.25rem;
}

.card-body {
  padding: 1.5rem;
}

.section-title {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.services-section {
  margin-bottom: 2rem;
}

.services-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.service-item {
  background: #f8f9fa;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.service-name {
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 0.25rem;
}

.service-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.85rem;
  color: #666;
}

.service-category {
  background: #e9ecef;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

.service-duration {
  background: #d1ecf1;
  color: #0c5460;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

.slots-section {
  margin-bottom: 1rem;
}

.time-slots {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.time-slot {
  background: white;
  border: 2px solid #e1e5e9;
  color: #495057;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  font-weight: 500;
}

.time-slot:hover {
  border-color: #667eea;
  background: #f8f9ff;
  transform: translateY(-1px);
}

.time-slot.selected {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: #667eea;
}

/* Reservation Section */
.reservation-section {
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

.reservation-card {
  background: white;
  border-radius: 15px;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.reservation-header {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.reservation-header h3 {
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

.reservation-summary {
  padding: 1.5rem 2rem;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
}

.summary-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  font-weight: 500;
  color: #333;
}

.summary-item:last-child {
  margin-bottom: 0;
}

.summary-item i {
  color: #667eea;
  width: 20px;
}

.reservation-form {
  padding: 2rem;
}

.reservation-form .form-group {
  margin-bottom: 1.5rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
}

.btn-cancel {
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

.btn-cancel:hover {
  background: #5a6268;
  transform: translateY(-1px);
}

.btn-confirm {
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

.btn-confirm:hover {
  transform: translateY(-1px);
  box-shadow: 0 5px 15px rgba(40, 167, 69, 0.4);
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .availability-container {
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
  
  .appointments-grid {
    grid-template-columns: 1fr;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .reservation-section {
    padding: 0.5rem;
  }
}
</style>
