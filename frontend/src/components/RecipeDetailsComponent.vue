<script setup>
import { Clock, Users, ChefHat } from "lucide-vue-next";

const props = defineProps({
  recipe: {
    type: Object,
    default: null,
  },
});

const normalizeStep = (step) => step.replace(/^\d+\.\s*/, "").trim();
</script>

<template>
  <div v-if="props.recipe" class="card" style="padding: 0; overflow: hidden">
    <img
      :src="props.recipe.image_url"
      :alt="props.recipe.name"
      style="width: 100%; height: 350px; object-fit: cover"
    />

    <div style="padding: 2rem">
      <h1 style="font-size: 2.5rem; margin-bottom: 0.5rem; color: var(--primary)">
        {{ props.recipe.name }}
      </h1>
      <p style="font-size: 1.2rem; color: var(--text-light); margin-bottom: 2rem">
        {{ props.recipe.description }}
      </p>

      <div
        style="
          display: flex;
          gap: 2rem;
          margin-bottom: 2rem;
          padding-bottom: 2rem;
          border-bottom: 1px solid var(--border-color);
        "
      >
        <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-light)">
          <Clock :size="24" /> <span>30 mins</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-light)">
          <Users :size="24" /> <span>2 servings</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-light)">
          <ChefHat :size="24" /> <span>Easy</span>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: minmax(250px, 1fr) 2fr; gap: 3rem">
        <div>
          <h3 style="font-size: 1.5rem; margin-bottom: 1.5rem">Ingredients</h3>
          <ul style="list-style: none; padding: 0">
            <li
              v-for="(ing, idx) in props.recipe.ingredients"
              :key="idx"
              style="
                display: flex;
                justify-content: space-between;
                padding: 0.8rem 0;
                border-bottom: 1px solid var(--border-color);
              "
            >
              <span style="font-weight: 500; text-transform: capitalize">{{ ing.name }}</span>
              <span style="color: var(--text-light)">{{ ing.quantity }} {{ ing.unit !== "pcs" ? ing.unit : "" }}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 style="font-size: 1.5rem; margin-bottom: 1.5rem">Instructions</h3>
          <div style="display: flex; flex-direction: column; gap: 1.5rem">
            <div
              v-for="(step, idx) in props.recipe.instructions"
              :key="idx"
              style="display: flex; gap: 1rem"
            >
              <template v-if="normalizeStep(step)">
                <div
                  style="
                    min-width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background-color: rgba(255, 107, 107, 0.1);
                    color: var(--primary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                  "
                >
                  {{ idx + 1 }}
                </div>
                <p style="margin-top: 0.2rem; font-size: 1.1rem">{{ normalizeStep(step) }}</p>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
