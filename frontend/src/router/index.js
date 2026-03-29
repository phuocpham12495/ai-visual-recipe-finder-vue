import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import RecipesPage from "../pages/RecipesPage.vue";
import RecipeDetailPage from "../pages/RecipeDetailPage.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: HomePage },
    { path: "/recipes", name: "recipes", component: RecipesPage },
    { path: "/recipes/:id", name: "recipe-detail", component: RecipeDetailPage },
  ],
});

export default router;
