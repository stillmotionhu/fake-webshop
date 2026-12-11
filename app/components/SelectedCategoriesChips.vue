<script setup lang="ts">
defineProps<{
  selectedCategories: Array<Category>;
}>();
</script>

<template>
  <div
    v-if="selectedCategories.length > 0"
    class="products__selected-categories-chips"
  >
    <span class="products__selected-categories-chips__title">Categories</span>

    <ul class="products__selected-categories-chips__list">
      <li
        v-for="category in selectedCategories"
        class="products__selected-categories-chips__item"
      >
        <span class="products__selected-categories-chips__item__label">
          {{ category.name }}
        </span>
        <span
          class="products__selected-categories-chips__item__remove-button"
          @click="$emit('setCategorySelection', category, false)"
        >
          <IconRemove
            class="products__selected-categories-chips__item__remove-button__icon"
          />
        </span>
      </li>
    </ul>
  </div>
</template>

<style lang="scss">
@keyframes reveal-selected-categories-chips {
  0% {
    opacity: 0;
    transform: scale(0.6, 0.8);
  }

  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.products__selected-categories-chips {
  display: flex;
  flex-direction: row;
  gap: 16px;
  align-items: center;
  height: 64px;
  padding: 4px;
  width: fit-content;
  background-color: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 32px;
  box-shadow:
    0 0 32px rgba(0, 0, 0, 0.075),
    inset 0 1px 0 rgba(255, 255, 255, 0.5),
    inset 0 -1px 0 rgba(255, 255, 255, 0.1),
    inset 0 0 30px 5px rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(5px);
  animation-name: reveal-selected-categories-chips;
  animation-duration: 0.4s;
  animation-timing-function: cubic-bezier(0.165, 0.84, 0.44, 1);
  animation-fill-mode: backwards;

  &__title {
    margin-left: 16px;
    font-weight: 500;
  }

  &__list {
    display: flex;
    flex-direction: row;
    gap: 4px;
    padding: 0;
    margin: 0;
  }

  &__item {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding-left: 16px;
    padding-right: 8px;
    height: 52px;
    background-color: rgba(255, 255, 255, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 32px;
    box-shadow:
      0 0 32px rgba(0, 0, 0, 0.075),
      inset 0 1px 0 rgba(255, 255, 255, 0.5),
      inset 0 -1px 0 rgba(255, 255, 255, 0.1),
      inset 0 0 30px 5px rgba(255, 255, 255, 0.2);

    &__remove-button {
      display: flex;
      cursor: pointer;
      padding: 6px;

      &__icon {
        width: 16px;
      }
    }
  }
}
</style>
