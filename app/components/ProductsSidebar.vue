<script setup lang="ts">
const props = defineProps<{
  selectedAvailability: AvailabilityOptions;
  categories: Array<Category> | undefined;
  selectedCategories: Array<Category>;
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
            <ProductsSidebarRadioButton
              value="all-items"
              label="All Items"
              :selected-availability="selectedAvailability"
              @set-selected-availability="
                ($value: AvailabilityOptions) =>
                  $emit('setSelectedAvailability', $value)
              "
            />
          </li>
          <li class="products__sidebar__list__item">
            <ProductsSidebarRadioButton
              value="in-stock"
              label="In Stock"
              :selected-availability="selectedAvailability"
              @set-selected-availability="
                ($value: AvailabilityOptions) =>
                  $emit('setSelectedAvailability', $value)
              "
            />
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
            <ProductsSidebarCategoryCheckbox
              :category="category"
              :is-selected="
                selectedCategories.filter(
                  (selectedCategory: Category) =>
                    selectedCategory.slug === category.slug,
                ).length > 0
              "
              @update:modelValue="
                ($value: boolean) =>
                  $emit('setCategorySelection', category, $value)
              "
            />
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>

<style lang="scss">
.products__sidebar {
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
