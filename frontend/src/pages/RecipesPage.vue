<script setup>
import { computed, onMounted, ref } from "vue";
import axios from "axios";
import { Trash2, Edit, Plus, X } from "lucide-vue-next";
import LoadingIndicator from "../components/LoadingIndicator.vue";
import ErrorMessage from "../components/ErrorMessage.vue";

const recipes = ref([]);
const isLoading = ref(true);
const error = ref("");
const showForm = ref(false);
const editingId = ref(null);
const isGeneratingImg = ref(false);
const currentPage = ref(1);
const recipesPerPage = 5;
const formData = ref({
  name: "",
  description: "",
  instructions: "",
  image_url: "",
});

const totalPages = computed(() => Math.ceil(recipes.value.length / recipesPerPage));
const pagedRecipes = computed(() =>
  recipes.value.slice((currentPage.value - 1) * recipesPerPage, currentPage.value * recipesPerPage),
);

const fetchRecipes = async () => {
  isLoading.value = true;
  try {
    const { data } = await axios.get("http://localhost:3001/api/recipes");
    recipes.value = data || [];
    error.value = "";
  } catch (_err) {
    error.value = "Failed to load recipes";
  } finally {
    isLoading.value = false;
  }
};

const handleCreateNew = () => {
  editingId.value = null;
  formData.value = { name: "", description: "", instructions: "", image_url: "" };
  showForm.value = true;
};

const handleEdit = (recipe) => {
  editingId.value = recipe.id;
  formData.value = {
    name: recipe.name || "",
    description: recipe.description || "",
    instructions: recipe.instructions || "",
    image_url: recipe.image_url || "",
  };
  showForm.value = true;
};

const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this recipe?")) return;
  try {
    await axios.delete(`http://localhost:3001/api/recipes/${id}`);
    recipes.value = recipes.value.filter((recipe) => recipe.id !== id);
  } catch (_err) {
    window.alert("Failed to delete recipe");
  }
};

const handleSubmit = async () => {
  if (!formData.value.name) {
    window.alert("Name is required");
    return;
  }
  try {
    if (editingId.value) {
      await axios.put(`http://localhost:3001/api/recipes/${editingId.value}`, formData.value);
    } else {
      await axios.post("http://localhost:3001/api/recipes", formData.value);
    }
    showForm.value = false;
    await fetchRecipes();
  } catch (_err) {
    window.alert("Failed to save recipe");
  }
};

const handleGenerateImage = async () => {
  if (!formData.value.name) {
    window.alert("Please enter a Recipe Name first!");
    return;
  }
  isGeneratingImg.value = true;
  try {
    const { data } = await axios.post("http://localhost:3001/api/generate-image", {
      prompt: formData.value.name,
    });
    formData.value.image_url = data.imageUrl;
  } catch (_err) {
    window.alert("Failed to generate image. Please try again.");
  } finally {
    isGeneratingImg.value = false;
  }
};

onMounted(fetchRecipes);
</script>

<template>
  <div style="max-width: 800px; margin: 0 auto">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem">
      <h2 style="font-size: 2rem">Recipe Manager</h2>
      <button
        v-if="!showForm"
        class="btn btn-primary"
        style="display: flex; align-items: center; gap: 0.5rem"
        @click="handleCreateNew"
      >
        <Plus :size="20" /> Add Recipe
      </button>
    </div>

    <div
      v-if="showForm"
      style="
        background-color: #fff;
        padding: 2rem;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        margin-bottom: 2rem;
      "
    >
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem">
        <h3>{{ editingId ? "Edit Recipe" : "Create New Recipe" }}</h3>
        <button class="btn btn-secondary" style="padding: 0.5rem" @click="showForm = false">
          <X :size="20" />
        </button>
      </div>

      <form style="display: flex; flex-direction: column; gap: 1rem" @submit.prevent="handleSubmit">
        <div>
          <label style="display: block; margin-bottom: 0.5rem; font-weight: bold">Recipe Name</label>
          <input
            v-model="formData.name"
            type="text"
            style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid #ddd"
            placeholder="e.g. Delicious Pasta"
            required
          />
        </div>

        <div>
          <label style="display: block; margin-bottom: 0.5rem; font-weight: bold">Description</label>
          <input
            v-model="formData.description"
            type="text"
            style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid #ddd"
            placeholder="Short description..."
          />
        </div>

        <div>
          <label style="display: block; margin-bottom: 0.5rem; font-weight: bold">Image URL</label>
          <div style="display: flex; gap: 0.5rem">
            <input
              v-model="formData.image_url"
              type="text"
              style="flex: 1; padding: 0.75rem; border-radius: 8px; border: 1px solid #ddd"
              placeholder="https://..."
            />
            <button
              type="button"
              class="btn btn-secondary"
              style="white-space: nowrap"
              :disabled="isGeneratingImg"
              @click="handleGenerateImage"
            >
              {{ isGeneratingImg ? "Generating..." : "✨ Generate AI Image" }}
            </button>
          </div>
          <img
            v-if="formData.image_url"
            :src="formData.image_url"
            alt="Preview"
            style="margin-top: 0.5rem; height: 100px; border-radius: 8px; object-fit: cover"
          />
        </div>

        <div>
          <label style="display: block; margin-bottom: 0.5rem; font-weight: bold">
            Instructions (Line breaks allowed)
          </label>
          <textarea
            v-model="formData.instructions"
            style="
              width: 100%;
              padding: 0.75rem;
              border-radius: 8px;
              border: 1px solid #ddd;
              min-height: 100px;
              resize: vertical;
            "
            placeholder="Step 1...&#10;Step 2..."
          />
        </div>

        <button type="submit" class="btn btn-primary" style="align-self: flex-start; margin-top: 1rem">
          {{ editingId ? "Update Recipe" : "Create Recipe" }}
        </button>
      </form>
    </div>

    <LoadingIndicator v-if="isLoading" text="Fetching recipes..." />
    <ErrorMessage v-else-if="error" :message="error" />
    <div v-else-if="recipes.length === 0" style="text-align: center; padding: 3rem; color: var(--text-light)">
      No recipes found in the database.
    </div>
    <div v-else style="display: grid; grid-template-columns: 1fr; gap: 1rem">
      <div
        v-for="recipe in pagedRecipes"
        :key="recipe.id"
        style="
          display: flex;
          align-items: center;
          background-color: #fff;
          padding: 1rem;
          border-radius: 12px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        "
      >
        <img
          :src="recipe.image_url || 'https://placehold.co/100x100?text=Food'"
          :alt="recipe.name"
          style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px; margin-right: 1rem"
        />
        <div style="flex: 1">
          <h3 style="margin: 0 0 0.25rem 0; font-size: 1.2rem">{{ recipe.name }}</h3>
          <p style="margin: 0; color: var(--text-light); font-size: 0.9rem">
            {{ recipe.description || "No description available." }}
          </p>
        </div>
        <div style="display: flex; gap: 0.5rem; align-items: center">
          <router-link
            :to="`/recipes/${recipe.id}`"
            class="btn btn-primary"
            style="padding: 0.5rem 1rem; text-decoration: none; font-size: 0.9rem"
          >
            View Recipe
          </router-link>
          <button
            class="btn btn-secondary"
            style="padding: 0.5rem; background-color: #f1f2f6; color: #2f3640; border: none"
            title="Edit"
            @click="handleEdit(recipe)"
          >
            <Edit :size="18" />
          </button>
          <button
            class="btn btn-secondary"
            style="padding: 0.5rem; background-color: #ff7675; color: #fff; border: none"
            title="Delete"
            @click="handleDelete(recipe.id)"
          >
            <Trash2 :size="18" />
          </button>
        </div>
      </div>

      <div
        v-if="recipes.length > recipesPerPage"
        style="display: flex; justify-content: center; align-items: center; margin-top: 1.5rem; gap: 1rem"
      >
        <button
          class="btn btn-secondary"
          :disabled="currentPage === 1"
          @click="currentPage = Math.max(currentPage - 1, 1)"
        >
          Previous
        </button>
        <span>Page {{ currentPage }} of {{ totalPages }}</span>
        <button
          class="btn btn-secondary"
          :disabled="currentPage === totalPages"
          @click="currentPage = Math.min(currentPage + 1, totalPages)"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>
