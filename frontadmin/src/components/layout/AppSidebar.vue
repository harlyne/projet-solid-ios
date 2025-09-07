<template>
  <aside class="sidebar">
    <!-- Logo et titre -->
    <div class="sidebar-header">
      <div class="logo">
        <img src="@/assets/ism-logo.jpg" alt="ISM Logo" class="logo-image" />
      </div>
      <h2 class="sidebar-title">Admin</h2>
    </div>

    <!-- Navigation -->
    <nav class="sidebar-nav">
      <router-link to="/dashboard" class="nav-item" active-class="active">
        <span class="nav-text">Tableau de bord</span>
      </router-link>

      <router-link to="/admins" class="nav-item" active-class="active">
        <span class="nav-text">Administrateurs</span>
      </router-link>

      <router-link to="/vigiles" class="nav-item" active-class="active">
        <span class="nav-text">Vigiles</span>
      </router-link>

      <router-link to="/etudiants" class="nav-item" active-class="active">
        <span class="nav-text">Étudiants</span>
      </router-link>

      <router-link to="/filieres" class="nav-item" active-class="active">
        <span class="nav-text">Filières</span>
      </router-link>

      <router-link to="/cours" class="nav-item" active-class="active">
        <span class="nav-text">Cours</span>
      </router-link>

      <router-link to="/absences" class="nav-item" active-class="active">
        <span class="nav-text">Gestion présence</span>
      </router-link>

      <router-link to="/justifications" class="nav-item" active-class="active">
        <span class="nav-text">Gestion justifications</span>
      </router-link>
    </nav>

    <!-- Déconnexion -->
    <div class="sidebar-footer">
      <button @click="logout" class="logout-btn">
        <Icon name="log-out" :size="18" color="white" />
        <span class="nav-text">Déconnexion</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { useRouter } from 'vue-router';
import Icon from '@/components/ui/Icon.vue';

const router = useRouter();

const logout = () => {
  // Supprimer les données d'authentification
  localStorage.removeItem('isAuthenticated');
  localStorage.removeItem('user');
  localStorage.removeItem('token'); // Supprimer le token JWT

  console.log('Déconnexion...');
  router.push('/login');
};
</script>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  width: 250px;
  height: 100vh;
  background: linear-gradient(180deg, #f19120 0%, #e68616 100%);
  display: flex;
  flex-direction: column;
  font-family: 'Montserrat', sans-serif;
  z-index: 1000;
}

.sidebar-header {
  padding: 2rem 1.5rem;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.logo {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 1rem;
}

.logo-image {
  width: 80px;
  height: 80px;
  object-fit: contain;
}

.sidebar-title {
  color: white;
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
}

.sidebar-nav {
  flex: 1;
  padding: 1rem 0;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem;
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
}

.nav-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-left-color: white;
}

.nav-item.active {
  background-color: rgba(255, 255, 255, 0.2);
  border-left-color: white;
  font-weight: 600;
}

.nav-icon {
  font-size: 1.2rem;
  margin-right: 0.75rem;
  width: 20px;
  text-align: center;
}

.nav-text {
  font-size: 0.95rem;
}

.sidebar-footer {
  padding: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem 1.5rem;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  border-radius: 6px;
  transition: background-color 0.3s ease;
  font-family: 'Montserrat', sans-serif;
}

.logout-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

/* Mobile responsive */
@media (max-width: 1024px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .sidebar.open {
    transform: translateX(0);
  }
}

@media (max-width: 768px) {
  .sidebar {
    width: 100%;
  }

  .sidebar-header {
    padding: 1.5rem 1rem;
  }

  .logo-image {
    width: 60px;
    height: 60px;
  }
}
</style>
