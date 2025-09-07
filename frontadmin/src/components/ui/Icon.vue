<template>
  <svg
    :width="size"
    :height="size"
    :class="['icon', `icon-${name}`, className]"
    :style="{ color }"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <!-- Flux parallèle (filter) -->
    <path
      v-if="name === 'filter'"
      d="M2 6L9 13V20H11V13L18 6V4H2V6ZM4.83 6H15.17L10 11.17L4.83 6Z"
    />

    <!-- Cercle avec croix (circle-with-cross) -->
    <path
      v-if="name === 'circle-with-cross'"
      d="M10 18C5.58 18 2 14.42 2 10S5.58 2 10 2S18 5.58 18 10S14.42 18 10 18ZM10 4C6.69 4 4 6.69 4 10S6.69 16 10 16S16 13.31 16 10S13.31 4 10 4ZM13.41 12L12 13.41L10 11.41L8 13.41L6.59 12L8.59 10L6.59 8L8 6.59L10 8.59L12 6.59L13.41 8L11.41 10L13.41 12Z"
    />

    <!-- Modifier (edit) -->
    <path
      v-if="name === 'edit'"
      d="M3 17.25V14L14.06 2.94C14.25 2.75 14.54 2.75 14.73 2.94L17.06 5.27C17.25 5.46 17.25 5.75 17.06 5.94L6 17H2.75C2.34 17 2 16.66 2 16.25C2 15.84 2.34 15.5 2.75 15.5H3V17.25ZM15.71 4.04L14.25 2.58L4.92 11.92L4.92 14.08H7.08L16.42 4.75L15.71 4.04Z"
    />

    <!-- Loupe (magnifying-glass) -->
    <path
      v-if="name === 'magnifying-glass'"
      d="M12.9 14.32C11.72 15.35 10.18 16 8.5 16C4.91 16 2 13.09 2 9.5S4.91 3 8.5 3S15 5.91 15 9.5C15 11.18 14.35 12.72 13.32 13.9L17.71 18.29C18.1 18.68 18.1 19.32 17.71 19.71C17.32 20.1 16.68 20.1 16.29 19.71L12.9 14.32ZM8.5 14C11.81 14 14.5 11.31 14.5 8C14.5 4.69 11.81 2 8.5 2S2.5 4.69 2.5 8S5.19 14 8.5 14Z"
    />

    <!-- Déconnexion (log-out) -->
    <path
      v-if="name === 'log-out'"
      d="M5 5V3C5 2.45 5.45 2 6 2H18C18.55 2 19 2.45 19 3V17C19 17.55 18.55 18 18 18H6C5.45 18 5 17.55 5 17V15H7V16H17V4H7V5H5ZM10.09 15.59L11.5 17L16.5 12L11.5 7L10.09 8.41L12.67 11H3V13H12.67L10.09 15.59Z"
    />

    <!-- Tasse (trash) -->
    <path
      v-if="name === 'trash'"
      d="M16 9V16C16 17.1 15.1 18 14 18H6C4.9 18 4 17.1 4 16V9H16ZM14.5 3L13.5 2H8.5L7.5 3H4V5H18V3H14.5ZM6 7V16H14V7H6Z"
    />

    <!-- Avertissement (warning) -->
    <path
      v-if="name === 'warning'"
      d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zM11 15H9v-2h2v2zm0-4H9V5h2v6z"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  name: {
    type: String,
    required: true,
    validator: (value) =>
      [
        'filter',
        'circle-with-cross',
        'edit',
        'magnifying-glass',
        'log-out',
        'trash',
        'warning',
      ].includes(value),
  },
  size: {
    type: [String, Number],
    default: 20,
  },
  color: {
    type: String,
    default: 'currentColor',
  },
  className: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>
.icon {
  display: inline-block;
  vertical-align: middle;
  transition: all 0.2s ease;
}

.icon-filter {
  fill: #666;
}

.icon-circle-with-cross {
  fill: #dc3545;
}

.icon-edit {
  fill: #28a745;
}

.icon-magnifying-glass {
  fill: #007bff;
}

.icon-log-out {
  fill: #dc3545;
}

.icon-trash {
  fill: #dc3545;
}

.icon-warning {
  fill: #ffc107;
}

.icon:hover {
  transform: scale(1.1);
}
</style>
