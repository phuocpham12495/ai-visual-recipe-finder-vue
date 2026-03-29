<script setup>
defineProps({
  text: {
    type: String,
    default: "Loading...",
  },
});
</script>

<template>
  <div style="text-align: center; padding: 2rem">
    <span class="loader-spinner" style="width: 40px; height: 40px"></span>
    <p style="margin-top: 1rem; color: var(--text-light)">{{ text }}</p>
  </div>
</template>
