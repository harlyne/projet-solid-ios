<template>
  <div class="login-container">
    <div class="login-card">
      <!-- Logo ISM -->
      <div class="logo-container">
        <div class="logo">
          <img src="@/assets/ism-logo.jpg" alt="ISM Logo" class="logo-image" />
        </div>
      </div>

      <!-- Formulaire -->
      <form class="login-form" @submit.prevent="handleLogin">
        <input
          type="email"
          v-model="loginData.email"
          placeholder="Email"
          class="login-input"
          required
        />

        <input
          type="password"
          v-model="loginData.password"
          placeholder="Mot de passe"
          class="login-input"
          required
        />

        <button type="submit" class="login-button">Connexion</button>

        <a href="#" class="forgot-password" @click.prevent="forgotPassword">
          Mot de passe oublié ? Cliquez ici!
        </a>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { login } from '@/services/authService';
import { useRouter } from 'vue-router';
import './auth.css';

const router = useRouter();

const loginData = ref({
  email: '',
  password: '',
});

const handleLogin = async () => {
  try {
    const response = await login(
      loginData.value.email,
      loginData.value.password
    );

    if (!response.user.role || response.user.role !== 'admin') {
      alert(
        'Seuls les administrateurs peuvent se connecter à cette interface.'
      );
      return;
    }

    // Stocker le token et les infos utilisateur
    localStorage.setItem('token', response.token);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('user', JSON.stringify(response.user));

    router.push('/dashboard');
  } catch (error) {
    alert(error);
  }
};

const forgotPassword = () => {
  alert('Fonctionnalité mot de passe oublié à implémenter');
};
</script>
