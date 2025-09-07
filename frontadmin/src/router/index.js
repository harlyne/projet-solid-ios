import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '@/views/auth/LoginView.vue';
import DashboardView from '@/views/dashboard/DashboardView.vue';

const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: {
      requiresAuth: false,
    },
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashboardView,
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/vigiles',
    name: 'Vigiles',
    component: () => import('@/views/vigiles/VigilesListView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/vigiles/create',
    name: 'VigileCreate',
    component: () => import('@/views/vigiles/VigileCreateView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/vigiles/:id/edit',
    name: 'VigileEdit',
    component: () => import('@/views/vigiles/VigileEditView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/etudiants',
    name: 'Etudiants',
    component: () => import('@/views/etudiants/EtudiantsListView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/etudiants/create',
    name: 'EtudiantCreate',
    component: () => import('@/views/etudiants/EtudiantCreateView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/etudiants/:id/edit',
    name: 'EtudiantEdit',
    component: () => import('@/views/etudiants/EtudiantEditView.vue'),
    meta: {
      requiresAuth: true,
    },
  },

  {
    path: '/filieres',
    name: 'Filieres',
    component: () => import('@/views/filieres/FilieresListView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/filieres/create',
    name: 'FiliereCreate',
    component: () => import('@/views/filieres/FiliereCreateView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/filieres/:id/edit',
    name: 'FiliereEdit',
    component: () => import('@/views/filieres/FiliereEditView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/cours',
    name: 'Cours',
    component: () => import('@/views/cours/CoursListView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/cours/create',
    name: 'CoursCreate',
    component: () => import('@/views/cours/CoursCreateView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/cours/:id/edit',
    name: 'CoursEdit',
    component: () => import('@/views/cours/CoursEditView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/absences',
    name: 'Absences',
    component: () => import('@/views/absences/AbsencesListView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/admins',
    name: 'Admins',
    component: () => import('@/views/admins/AdminsListView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/admins/create',
    name: 'AdminCreate',
    component: () => import('@/views/admins/AdminCreateView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/admins/:id/edit',
    name: 'AdminEdit',
    component: () => import('@/views/admins/AdminEditView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/justifications',
    name: 'Justifications',
    component: () =>
      import('@/views/justifications/JustificationsListView.vue'),
    meta: {
      requiresAuth: true,
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Guard pour l'authentification (simplifié pour l'instant)
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login');
  } else {
    next();
  }
});

export default router;
