<template>
  <div class="home-container">
    <!-- Hero Section -->
    <div class="hero-section">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">
            <span class="title-main">Bienvenida a</span>
            <span class="title-brand">Yilian's Nails</span>
          </h1>
          <p class="hero-subtitle">
            Tu salón de belleza de confianza para el cuidado profesional de manos y pies
          </p>
          <div class="hero-features">
            <div class="feature-item">
              <i class="fas fa-clock"></i>
              <span>Lun-Vie 9:00–15:00</span>
            </div>
            <div class="feature-item">
              <i class="fas fa-spa"></i>
              <span>Servicios para manos y pies</span>
            </div>
            <div class="feature-item">
              <i class="fas fa-star"></i>
              <span>Profesionales certificadas</span>
            </div>
          </div>
        </div>
        <div class="hero-image">
          <div class="image-placeholder">
            <i class="fas fa-spa"></i>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="cta-section">
      <!-- Not Authenticated -->
      <div v-if="!auth.token" class="auth-cta">
        <div class="cta-card welcome-card">
          <div class="cta-icon">
            <i class="fas fa-user-plus"></i>
          </div>
          <h3>¿Nueva por aquí?</h3>
          <p>Únete a nuestra comunidad y disfruta de servicios de manicura profesional</p>
          <div class="cta-buttons">
            <RouterLink class="btn btn-primary" to="/register">
              <i class="fas fa-user-plus"></i>
              Crear Cuenta
            </RouterLink>
            <RouterLink class="btn btn-secondary" to="/login">
              <i class="fas fa-sign-in-alt"></i>
              Iniciar Sesión
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Authenticated - Client -->
      <div v-else-if="auth.user?.role === 'client'" class="user-cta">
        <div class="cta-card client-card">
          <div class="cta-icon">
            <i class="fas fa-calendar-check"></i>
          </div>
          <h3>¡Hola {{ auth.user.name }}!</h3>
          <p>¿Lista para tu próxima cita? Explora nuestros horarios disponibles</p>
          <div class="cta-buttons">
            <RouterLink class="btn btn-primary" to="/availability">
              <i class="fas fa-calendar-alt"></i>
              Ver Turnos Disponibles
            </RouterLink>
            <RouterLink class="btn btn-outline" to="/my-reservations">
              <i class="fas fa-bookmark"></i>
              Mis Reservas
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Authenticated - Manicurist -->
      <div v-else-if="auth.user?.role === 'manicurist'" class="user-cta">
        <div class="cta-card manicurist-card">
          <div class="cta-icon">
            <i class="fas fa-briefcase"></i>
          </div>
          <h3>¡Bienvenida {{ auth.user.name }}!</h3>
          <p>Gestiona tu agenda y revisa las citas programadas para hoy</p>
          <div class="cta-buttons">
            <RouterLink class="btn btn-primary" to="/my-work">
              <i class="fas fa-briefcase"></i>
              Ver Mis Turnos
            </RouterLink>
            <RouterLink class="btn btn-outline" to="/services">
              <i class="fas fa-spa"></i>
              Gestionar Servicios
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Authenticated - Admin -->
      <div v-else-if="auth.user?.role === 'admin'" class="user-cta">
        <div class="cta-card admin-card">
          <div class="cta-icon">
            <i class="fas fa-users-cog"></i>
          </div>
          <h3>Panel de Administración</h3>
          <p>Gestiona usuarios, servicios y supervisa las operaciones del salón</p>
          <div class="cta-buttons">
            <RouterLink class="btn btn-primary" to="/admin/users">
              <i class="fas fa-users-cog"></i>
              Gestionar Usuarios
            </RouterLink>
            <RouterLink class="btn btn-outline" to="/services">
              <i class="fas fa-spa"></i>
              Servicios
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Services Preview -->
    <div class="services-preview">
      <div class="section-header">
        <h2>Nuestros Servicios</h2>
        <p>Ofrecemos una amplia gama de tratamientos para el cuidado de tus manos y pies</p>
      </div>
      
      <div class="services-grid">
        <div class="service-card">
          <div class="service-icon">
            <i class="fas fa-hand-paper"></i>
          </div>
          <h3>Manicura</h3>
          <p>Cuidado completo de manos con técnicas profesionales y productos de calidad</p>
          <ul class="service-features">
            <li>Limado y forma</li>
            <li>Cutícula y hidratación</li>
            <li>Esmaltado profesional</li>
          </ul>
        </div>

        <div class="service-card">
          <div class="service-icon">
            <i class="fas fa-shoe-prints"></i>
          </div>
          <h3>Pedicura</h3>
          <p>Tratamiento relajante para el cuidado y embellecimiento de tus pies</p>
          <ul class="service-features">
            <li>Exfoliación y limpieza</li>
            <li>Cuidado de uñas</li>
            <li>Masaje relajante</li>
          </ul>
        </div>

        <div class="service-card">
          <div class="service-icon">
            <i class="fas fa-gem"></i>
          </div>
          <h3>Diseños Especiales</h3>
          <p>Arte en uñas y diseños personalizados para ocasiones especiales</p>
          <ul class="service-features">
            <li>Nail art personalizado</li>
            <li>Decoraciones especiales</li>
            <li>Técnicas avanzadas</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Contact Info -->
    <div class="contact-section">
      <div class="contact-card">
        <div class="contact-header">
          <h3>
            <i class="fas fa-map-marker-alt"></i>
            Visítanos
          </h3>
        </div>
        <div class="contact-content">
          <div class="contact-info">
            <div class="info-item">
              <i class="fas fa-clock"></i>
              <div>
                <strong>Horarios</strong>
                <span>Lunes a Viernes: 9:00 AM - 3:00 PM</span>
              </div>
            </div>
            <div class="info-item">
              <i class="fas fa-phone"></i>
              <div>
                <strong>Teléfono</strong>
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
            <div class="info-item">
              <i class="fas fa-envelope"></i>
              <div>
                <strong>Email</strong>
                <span>info@yiliansnails.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { RouterLink } from 'vue-router'

const auth = useAuthStore()
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Hero Section */
.hero-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  border-radius: 20px;
  margin-bottom: 4rem;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  padding: 0 2rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.title-main {
  display: block;
  color: #333;
  font-size: 2rem;
}

.title-brand {
  display: block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 3.5rem;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: #6c757d;
  margin-bottom: 2rem;
  line-height: 1.6;
}

.hero-features {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #495057;
  font-weight: 500;
}

.feature-item i {
  color: #667eea;
  font-size: 1.2rem;
  width: 24px;
}

.hero-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.image-placeholder {
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 6rem;
  color: white;
  box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
}

/* CTA Section */
.cta-section {
  margin-bottom: 4rem;
}

.cta-card {
  background: white;
  border-radius: 20px;
  padding: 3rem 2rem;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border-left: 5px solid #667eea;
}

.welcome-card {
  border-left-color: #4facfe;
}

.client-card {
  border-left-color: #28a745;
}

.manicurist-card {
  border-left-color: #ffc107;
}

.admin-card {
  border-left-color: #dc3545;
}

.cta-icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  color: #667eea;
}

.welcome-card .cta-icon {
  color: #4facfe;
}

.client-card .cta-icon {
  color: #28a745;
}

.manicurist-card .cta-icon {
  color: #ffc107;
}

.admin-card .cta-icon {
  color: #dc3545;
}

.cta-card h3 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #333;
}

.cta-card p {
  font-size: 1.1rem;
  color: #6c757d;
  margin-bottom: 2rem;
  line-height: 1.6;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 1rem 2rem;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
  color: white;
}

.btn-secondary {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
}

.btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(79, 172, 254, 0.3);
  color: white;
}

.btn-outline {
  background: transparent;
  color: #667eea;
  border-color: #667eea;
}

.btn-outline:hover {
  background: #667eea;
  color: white;
  transform: translateY(-2px);
}

/* Services Preview */
.services-preview {
  margin-bottom: 4rem;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1rem;
}

.section-header p {
  font-size: 1.1rem;
  color: #6c757d;
  max-width: 600px;
  margin: 0 auto;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.service-card {
  background: white;
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border-top: 4px solid #667eea;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.service-card:nth-child(2) {
  border-top-color: #4facfe;
}

.service-card:nth-child(3) {
  border-top-color: #f093fb;
}

.service-icon {
  font-size: 3rem;
  color: #667eea;
  margin-bottom: 1.5rem;
}

.service-card:nth-child(2) .service-icon {
  color: #4facfe;
}

.service-card:nth-child(3) .service-icon {
  color: #f093fb;
}

.service-card h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1rem;
}

.service-card p {
  color: #6c757d;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.service-features {
  list-style: none;
  padding: 0;
  margin: 0;
}

.service-features li {
  padding: 0.5rem 0;
  color: #495057;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.service-features li::before {
  content: '\f00c';
  font-family: 'Font Awesome 5 Free';
  font-weight: 900;
  color: #28a745;
  font-size: 0.8rem;
}

/* Contact Section */
.contact-section {
  margin-bottom: 4rem;
}

.contact-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
}

.contact-header {
  padding: 2rem 2rem 1rem;
  text-align: center;
}

.contact-header h3 {
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.contact-content {
  padding: 1rem 2rem 2rem;
}

.contact-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.info-item i {
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.9);
  width: 30px;
}

.info-item div {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info-item strong {
  font-weight: 600;
  font-size: 1rem;
}

.info-item span {
  opacity: 0.9;
  font-size: 0.9rem;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .title-main {
    font-size: 1.5rem;
  }

  .title-brand {
    font-size: 2.5rem;
  }

  .image-placeholder {
    width: 200px;
    height: 200px;
    font-size: 4rem;
  }

  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }

  .btn {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }

  .contact-info {
    grid-template-columns: 1fr;
  }

  .section-header h2 {
    font-size: 2rem;
  }

  .hero-section {
    padding: 2rem 0;
    margin-bottom: 2rem;
  }

  .hero-content {
    padding: 0 1rem;
  }

  .cta-card {
    padding: 2rem 1rem;
  }
}

@media (max-width: 480px) {
  .home-container {
    padding: 0 0.5rem;
  }

  .hero-title {
    font-size: 2rem;
  }

  .title-brand {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }

  .image-placeholder {
    width: 150px;
    height: 150px;
    font-size: 3rem;
  }

  .service-card {
    padding: 1.5rem;
  }

  .contact-header {
    padding: 1.5rem 1rem 0.5rem;
  }

  .contact-content {
    padding: 0.5rem 1rem 1.5rem;
  }

  .info-item {
    padding: 1rem;
  }
}
</style>
