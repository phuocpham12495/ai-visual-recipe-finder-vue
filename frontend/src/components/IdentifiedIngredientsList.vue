<script setup>
import { Check } from "lucide-vue-next";

defineProps({
  ingredients: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <div class="card" style="margin-top: 2rem">
    <h3 style="margin-bottom: 1rem; font-size: 1.4rem">Identified Ingredients</h3>
    <div class="ingredients-list">
      <div v-for="(ingredient, index) in ingredients" :key="index" class="ingredient-tag">
        <Check :size="16" />
        {{ ingredient }}
      </div>
    </div>
  </div>
</template>
