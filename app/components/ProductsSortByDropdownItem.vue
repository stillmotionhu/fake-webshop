<script setup lang="ts">
defineProps<{
  value: string;
  isSelected: boolean;
}>();
</script>

<template>
  <li
    class="products__sort-by-dropdown__item"
    :class="{ 'products__sort-by-dropdown__item--selected': isSelected }"
    @click="$emit('handleOptionSelection', value)"
  >
    <div class="products__sort-by-dropdown__item__label">
      <slot />
    </div>

    <svg class="products__sort-by-dropdown__item__checkmark" viewBox="0 0 12 9">
      <polyline points="1 5 4 8 11 1"></polyline>
    </svg>
  </li>
</template>

<style lang="scss">
.products__sort-by-dropdown__item {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 16px;
  border: 1px solid transparent;
  border-radius: 32px;
  cursor: pointer;
  transition: all 0.2s ease-out;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }

  &__label {
    .products__sort-by-dropdown__item--selected & {
      font-weight: 600;
    }
  }

  &__checkmark {
    width: 12px;
    height: 9px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 16;
    stroke-dashoffset: 16;
    transition: all 0.1s ease-out;
    transition-delay: 0;

    .products__sort-by-dropdown__item--selected & {
      stroke-dashoffset: 0;
      transition: all 0.2s ease-out;
      transition-delay: 0.1s;
    }
  }
}
</style>
