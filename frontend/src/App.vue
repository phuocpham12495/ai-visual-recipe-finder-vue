<script setup>
import { ChefHat, Database } from "lucide-vue-next";
</script>

<template>
  <div class="app-container">
    <header
      class="app-header"
      style="display: flex; justify-content: space-between; align-items: center"
    >
      <router-link to="/" style="text-decoration: none; color: inherit">
        <h1 class="app-title" style="margin: 0">
          <ChefHat :size="32" />
          AI Visual Recipe Finder
        </h1>
      </router-link>

      <nav>
        <router-link
          to="/recipes"
          class="btn btn-secondary"
          style="display: flex; align-items: center; gap: 0.5rem"
        >
          <Database :size="20" />
          Manage Recipes
        </router-link>
      </nav>
    </header>

    <main class="main-container">
      <router-view />
    </main>
  </div>
</template>
