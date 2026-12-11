<script setup lang="ts">
const props = defineProps<{
  category: Category;
  isSelected: boolean;
}>();

const selection: Ref<boolean> = ref(false);

watch(
  () => props.isSelected,
  () => {
    selection.value = props.isSelected;
  },
);
</script>

<template>
  <div class="products__sidebar__checkbox">
    <input
      class="products__sidebar__checkbox__input"
      type="checkbox"
      :id="category.slug + '-category'"
      v-model="selection"
      @change="$emit('update:modelValue', selection)"
    />
    <svg class="products__sidebar__checkbox__checkmark" viewBox="0 0 12 9">
      <polyline points="1 5 4 8 11 1"></polyline>
    </svg>
    <label
      class="products__sidebar__checkbox__label"
      :for="category.slug + '-category'"
    >
      {{ category.name }}
    </label>
  </div>
</template>

<style lang="scss">
.products__sidebar__checkbox {
  position: relative;
  display: flex;
  flex-direction: row;
  gap: 12px;
  align-items: center;
  cursor: pointer;

  &__input {
    appearance: none;
    background-color: transparent;
    margin: 0;

    &::before {
      content: "";
      display: block;
      width: 24px;
      height: 24px;
      background-color: rgba(255, 255, 255, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 8px;
      box-shadow:
        0 0 32px rgba(0, 0, 0, 0.15),
        inset 0 1px 0 rgba(255, 255, 255, 0.5),
        inset 0 -1px 0 rgba(255, 255, 255, 0.1),
        inset 0 0 30px 5px rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(5px);
    }

    &::after {
      content: "";
      position: absolute;
      top: 1px;
      left: 1px;
      display: block;
      width: 24px;
      height: 24px;
      background-color: var(--input-accent-color);
      border-radius: 6px;
      opacity: 0;
      transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      transition-delay: 0.1s;
    }

    &:checked::after {
      opacity: 1;
      transition-delay: 0;
    }
  }

  &__checkmark {
    position: absolute;
    top: 7px;
    left: 5px;
    width: 16px;
    height: 12px;
    fill: none;
    stroke: rgba(255, 255, 255, 0.9);
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 16;
    stroke-dashoffset: 16;
    transition: all 0.15s ease-out;
    transition-delay: 0;

    .products__sidebar__checkbox__input:checked ~ & {
      stroke-dashoffset: 0;
      transition: all 0.2s ease-out;
      transition-delay: 0.15s;
    }
  }

  &__label {
    width: 100%;
    cursor: pointer;
    transition: color 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    transition-delay: 0.1s;

    .products__sidebar__checkbox__input:checked ~ & {
      color: var(--input-accent-color);
      transition-delay: 0;
    }
  }
}
</style>
