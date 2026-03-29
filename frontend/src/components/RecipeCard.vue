<script setup>
const props = defineProps({
  recipe: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <router-link :to="`/recipes/${props.recipe.id}`">
    <div class="card recipe-card">
      <img :src="props.recipe.image_url" :alt="props.recipe.name" class="recipe-card-img" />
      <div class="recipe-card-content">
        <h3 class="recipe-card-title">{{ props.recipe.name }}</h3>
        <span v-if="props.recipe.match_count" class="recipe-match-badge">
          {{ props.recipe.match_count }} ingredient{{ props.recipe.match_count > 1 ? "s" : "" }}
          matched
        </span>
      </div>
    </div>
  </router-link>
</template>
