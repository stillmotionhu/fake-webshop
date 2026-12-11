<script setup lang="ts">
const props = defineProps<{
  value: AvailabilityOptions;
  label: string;
  selectedAvailability: AvailabilityOptions;
}>();
</script>

<template>
  <div class="products__sidebar__radio-button">
    <input
      class="products__sidebar__radio-button__input"
      type="radio"
      name="availability"
      :id="value"
      :value="value"
      :checked="selectedAvailability === value"
      @change="$emit('setSelectedAvailability', value)"
    />
    <label class="products__sidebar__radio-button__label" :for="value">
      {{ label }}
    </label>
  </div>
</template>

<style lang="scss">
.products__sidebar__radio-button {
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
      border-radius: 12px;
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
      top: 3px;
      left: 3px;
      display: block;
      width: 20px;
      height: 20px;
      background-color: var(--input-accent-color);
      border-radius: 11px;
      transform: scale(0);
      transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      transition-delay: 0.1s;
    }

    &:checked::after {
      transform: scale(1);
      transition-delay: 0;
    }
  }

  &__label {
    width: 100%;
    cursor: pointer;
    transition: color 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    transition-delay: 0.1s;

    .products__sidebar__radio-button__input:checked ~ & {
      color: var(--input-accent-color);
      transition-delay: 0;
    }
  }
}
</style>
