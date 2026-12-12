<script setup lang="ts">
const selectedValue = defineModel<string>("value", { required: true });

defineProps<{
  items: Array<IDropdownItem>;
}>();

defineSlots<{
  trigger(): any;
}>();

const isOpen: Ref<boolean> = ref(false);

const toggleIsOpen = (): void => {
  isOpen.value = !isOpen.value;
};

const close = (): void => {
  isOpen.value = false;
};

const setSelectedValue = (value: string): void => {
  selectedValue.value = value;
  close();
};
</script>

<template>
  <div class="dropdown" :data-is-open="isOpen">
    <button class="dropdown__trigger" @click="toggleIsOpen()">
      <slot name="trigger" />
    </button>

    <div class="dropdown__container">
      <ul class="dropdown__list">
        <li
          v-for="item in items"
          :key="item.value"
          class="dropdown__item"
          :data-is-selected="selectedValue === item.value"
          @click="setSelectedValue(item.value)"
        >
          <span class="dropdown__item__label">
            {{ item.label }}
          </span>

          <svg class="dropdown__item__checkmark" viewBox="0 0 12 9">
            <polyline points="1 5 4 8 11 1"></polyline>
          </svg>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss">
.dropdown {
  &__trigger {
    background: transparent;
    padding: 0;
    border: 0;
  }

  &__container {
    position: absolute;
    top: 72px;
    right: 0;
    width: 275px;
    padding: 4px;
    background-color: rgba(255, 255, 255, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 32px;
    box-shadow:
      0 0 32px rgba(0, 0, 0, 0.075),
      inset 0 1px 0 rgba(255, 255, 255, 0.5),
      inset 0 -1px 0 rgba(255, 255, 255, 0.1),
      inset 0 0 30px 5px rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(5px);
    visibility: hidden;
    opacity: 0;
    transform-origin: top right;
    transform: scale(0.3, 0.6) rotateX(-90deg) translateY(-10px);
    transition:
      visibility 0.5s linear,
      transform 0.25s ease-out,
      opacity 0.15s ease-out;
    transition-delay: 0;

    .dropdown[data-is-open="true"] & {
      visibility: visible;
      opacity: 1;
      transform: scale(1) rotateX(0) translateY(0);
      transition:
        visibility 0.5s linear,
        transform 0.5s cubic-bezier(0.28, 1.47, 0.13, 0.97),
        opacity 0.25s ease;
      transition-delay: 0.1s;
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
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
      .dropdown__item[data-is-selected="true"] & {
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

      .dropdown__item[data-is-selected="true"] & {
        stroke-dashoffset: 0;
        transition: all 0.2s ease-out;
        transition-delay: 0.1s;
      }
    }
  }
}
</style>
