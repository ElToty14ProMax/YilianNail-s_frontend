import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(createPinia())
app.use(router)
// initialize auth header if token exists
import { useAuthStore } from './stores/auth'
const auth = useAuthStore()
auth.init()
app.mount('#app')


