<script setup>
import { ref } from "vue";
import axios from "axios";
import ImageUploadComponent from "../components/ImageUploadComponent.vue";
import IdentifiedIngredientsList from "../components/IdentifiedIngredientsList.vue";
import RecipeSuggestionsList from "../components/RecipeSuggestionsList.vue";
import ErrorMessage from "../components/ErrorMessage.vue";
import LoadingIndicator from "../components/LoadingIndicator.vue";

const file = ref(null);
const preview = ref("");
const isLoading = ref(false);
const identifiedIngredients = ref([]);
const suggestedRecipes = ref([]);
const error = ref("");

const handleFileChange = (selectedFile) => {
  file.value = selectedFile;
  preview.value = URL.createObjectURL(selectedFile);
  error.value = "";
  identifiedIngredients.value = [];
  suggestedRecipes.value = [];
};

const handleUpload = async () => {
  if (!file.value) return;
  isLoading.value = true;
  error.value = "";

  const formData = new FormData();
  formData.append("image", file.value);

  try {
    const response = await axios.post("http://localhost:3001/api/upload-image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    const data = response.data;
    if (data.success) {
      identifiedIngredients.value = data.identifiedIngredients || [];
      suggestedRecipes.value = data.suggestedRecipes || [];
      if (identifiedIngredients.value.length === 0) {
        error.value = "No clear ingredients found, please try another image.";
      }
    } else {
      error.value = data.error || "Failed to identify ingredients.";
    }
  } catch (err) {
    error.value = err.response?.data?.error || "An error occurred while uploading the image.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="home-page">
    <div style="text-align: center; margin-bottom: 2rem">
      <h2 style="font-size: 2rem; margin-bottom: 0.5rem">What's in your fridge?</h2>
      <p style="color: var(--text-light)">
        Upload a photo of your ingredients and we'll suggest recipes for you.
      </p>
    </div>

    <ImageUploadComponent
      :preview="preview"
      :is-loading="isLoading"
      @file-select="handleFileChange"
      @upload="handleUpload"
    />

    <LoadingIndicator
      v-if="isLoading"
      text="Identifying ingredients and searching recipes..."
    />
    <ErrorMessage v-if="error" :message="error" />
    <IdentifiedIngredientsList
      v-if="identifiedIngredients.length > 0"
      :ingredients="identifiedIngredients"
    />
    <RecipeSuggestionsList v-if="suggestedRecipes.length > 0" :recipes="suggestedRecipes" />
    <div
      v-if="!isLoading && !error && identifiedIngredients.length > 0 && suggestedRecipes.length === 0"
      style="text-align: center; margin: 3rem 0; color: var(--text-light)"
    >
      <h3>No recipes found with these ingredients.</h3>
    </div>
  </div>
</template>
