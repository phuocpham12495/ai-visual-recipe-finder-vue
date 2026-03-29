<script setup>
import RecipeCard from "./RecipeCard.vue";

defineProps({
  recipes: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <div style="margin-top: 2.5rem">
    <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem">Suggested Recipes</h2>
    <p style="color: var(--text-light); margin-bottom: 1.5rem">
      Based on the ingredients we found, here's what you can make:
    </p>

    <div class="recipe-grid">
      <RecipeCard v-for="recipe in recipes" :key="recipe.id" :recipe="recipe" />
    </div>
  </div>
</template>
