<script setup lang="ts">
defineProps<{
  categories: Array<Category> | undefined;
}>();
</script>

<template>
  <section class="products__sidebar">
    <div class="products__sidebar__container">
      <h1 class="products__sidebar__title">Filter Options</h1>

      <section class="products__sidebar__section">
        <h2 class="products__sidebar__section__title">Availability</h2>

        <ul class="products__sidebar__list">
          <li class="products__sidebar__list__item">
            <ProductsSidebarRadioButton label="All Items" />
          </li>
          <li class="products__sidebar__list__item">
            <ProductsSidebarRadioButton label="In Stock" />
          </li>
        </ul>
      </section>

      <section class="products__sidebar__section">
        <h2 class="products__sidebar__section__title">Category</h2>

        <ul class="products__sidebar__list">
          <li
            class="products__sidebar__list__item"
            v-for="category in categories"
          >
            <ProductsSidebarCategoryCheckbox :category="category" />
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>

<style lang="scss">
.products__sidebar {
  position: sticky;
  top: 32px;
  left: 0;
  width: 400px;
  height: fit-content;

  &__section {
    &__title {
      margin: 16px 0;
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 0;
    margin: 0;

    &__item {
      list-style: none;
    }
  }
}
</style>
