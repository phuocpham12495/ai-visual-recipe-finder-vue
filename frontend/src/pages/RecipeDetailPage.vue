<script setup>
import { onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import axios from "axios";
import { ArrowLeft } from "lucide-vue-next";
import RecipeDetailsComponent from "../components/RecipeDetailsComponent.vue";
import ErrorMessage from "../components/ErrorMessage.vue";
import LoadingIndicator from "../components/LoadingIndicator.vue";

const route = useRoute();
const router = useRouter();
const recipe = ref(null);
const isLoading = ref(true);
const error = ref("");

const fetchRecipe = async (id) => {
  isLoading.value = true;
  error.value = "";
  try {
    const { data } = await axios.get(`http://localhost:3001/api/recipes/${id}`);
    recipe.value = data;
  } catch (_err) {
    error.value = "Failed to load recipe details.";
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => fetchRecipe(route.params.id));
watch(
  () => route.params.id,
  (newId) => fetchRecipe(newId),
);
</script>

<template>
  <div>
    <button class="btn btn-secondary" style="margin-bottom: 1.5rem" @click="router.back()">
      <ArrowLeft :size="20" />
      Back
    </button>

    <LoadingIndicator v-if="isLoading" text="Loading recipe..." />
    <ErrorMessage v-else-if="error" :message="error" />
    <RecipeDetailsComponent v-else-if="recipe" :recipe="recipe" />
  </div>
</template>
