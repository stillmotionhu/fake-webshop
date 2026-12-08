<script setup lang="ts">
defineProps<{
  categories: Array<Category> | undefined;
}>();
</script>

<template>
  <section class="products__sidebar">
    <div class="products__sidebar__container">
      <h1 class="products__sidebar__title">Filter Options</h1>

      <ul>
        <li v-for="category in categories">{{ category.name }}</li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss">
.products__sidebar {
  width: 400px;
}
</style>
