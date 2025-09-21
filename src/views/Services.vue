<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-2">
      <h3>Mis Servicios</h3>
      <span class="badge bg-info">Crea servicios que tus clientes podrán reservar</span>
    </div>
    <form class="row g-2 mb-3" @submit.prevent="save">
      <div class="col-md-3">
        <input v-model="form.name" class="form-control" placeholder="Nombre" required />
      </div>
      <div class="col-md-3">
        <select v-model="form.category" class="form-select" required>
          <option value="hands">Manos</option>
          <option value="feet">Pies</option>
        </select>
      </div>
      <div class="col-md-2">
        <input v-model.number="form.duration_minutes" type="number" min="30" class="form-control" placeholder="Duración" />
      </div>
      <div class="col-md-2">
        <button class="btn btn-primary w-100">Guardar</button>
      </div>
    </form>
    <table class="table">
      <thead>
        <tr><th>Nombre</th><th>Categoría</th><th>Duración</th><th></th></tr>
      </thead>
      <tbody>
        <tr v-for="s in items" :key="s.id">
          <td>{{ s.name }}</td>
          <td>{{ s.category }}</td>
          <td>{{ s.duration_minutes }}m</td>
          <td>
            <button class="btn btn-sm btn-outline-danger" @click="remove(s)">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="!items.length" class="alert alert-light border">Aún no tienes servicios. Usa el formulario para crear el primero.</div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { reactive, ref } from 'vue'

const items = ref([])
const form = reactive({ name: '', category: 'hands', duration_minutes: 60, is_active: true })

async function load(){
  const { data } = await axios.get('/api/services')
  items.value = data.data || data
}

async function save(){
  await axios.post('/api/services', form)
  form.name = ''
  await load()
}

async function remove(s){
  await axios.delete(`/api/services/${s.id}`)
  await load()
}

load()
</script>

<style scoped>
/* Add any component-specific styles here */
</style>


