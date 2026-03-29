<script setup>
defineProps({
  message: {
    type: String,
    default: "",
  },
});
</script>

<template>
  <div
    v-if="message"
    style="
      background-color: #ffeaa7;
      color: #d63031;
      padding: 1rem;
      border-radius: 8px;
      margin: 2rem 0;
      text-align: center;
    "
  >
    <strong>Error: </strong> {{ message }}
  </div>
</template>
