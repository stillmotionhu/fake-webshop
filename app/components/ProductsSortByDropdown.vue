<script setup lang="ts">
import type { Directive, DirectiveArguments, DirectiveBinding } from "vue";

const props = defineProps<{
  selectedValue: SortByOptions;
}>();

const emit = defineEmits(["handleOptionSelection"]);

const SORT_BY_OPTIONS_ITEMS: Array<SortByOptionItem> = [
  {
    value: "rating/desc",
    label: "Rating: Highest First",
  },
  {
    value: "rating/asc",
    label: "Rating: Lowest First",
  },
  {
    value: "title/asc",
    label: "Alphabetically: A-Z",
  },
  {
    value: "title/desc",
    label: "Alphabetically: Z-A",
  },
  {
    value: "price/asc",
    label: "Price: Lowest First",
  },
  {
    value: "price/desc",
    label: "Price: Highest First",
  },
];

const isOpen: Ref<boolean> = ref(false);

const toggleIsOpen = (): void => {
  isOpen.value = !isOpen.value;
};

const close = (): void => {
  isOpen.value = false;
};

const handleOptionSelection = (value: SortByOptions): void => {
  emit("handleOptionSelection", value);
  close();
};

const vClickOutside: Directive = {
  beforeMount: (element: any, binding: DirectiveBinding) => {
    element.clickOutsideEvent = (event: MouseEvent) => {
      if (!(element === event.target || element.contains(event.target))) {
        binding.value(event);
      }
    };

    document.body.addEventListener("click", element.clickOutsideEvent);
  },
  unmounted: (element: any) => {
    document.body.removeEventListener("click", element.clickOutsideEvent);
  },
};
</script>

<template>
  <div
    class="products__sort-by-dropdown"
    :class="{ 'products__sort-by-dropdown--open': isOpen }"
    v-click-outside="close"
  >
    <button class="products__sort-by-dropdown__trigger" @click="toggleIsOpen">
      <div class="products__sort-by-dropdown__trigger__container">
        <span
          v-for="index in Array.from({ length: 3 })"
          class="products__sort-by-dropdown__trigger__line"
        />
      </div>
    </button>

    <div class="products__sort-by-dropdown__container">
      <ul class="products__sort-by-dropdown__list">
        <ProductsSortByDropdownItem
          v-for="sortByOptionsItem in SORT_BY_OPTIONS_ITEMS"
          :value="sortByOptionsItem.value"
          :is-selected="selectedValue === sortByOptionsItem.value"
          @handle-option-selection="handleOptionSelection"
        >
          {{ sortByOptionsItem.label }}
        </ProductsSortByDropdownItem>
      </ul>
    </div>
  </div>
</template>

<style lang="scss">
.products__sort-by-dropdown {
  position: absolute;
  top: 0;
  right: 0;

  &__trigger {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 64px;
    height: 64px;
    background-color: rgba(255, 255, 255, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 32px;
    box-shadow:
      0 0 32px rgba(0, 0, 0, 0.075),
      inset 0 1px 0 rgba(255, 255, 255, 0.5),
      inset 0 -1px 0 rgba(255, 255, 255, 0.1),
      inset 0 0 30px 5px rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(5px);
    cursor: pointer;
    transition: transform 0.35s cubic-bezier(0.44, 1.14, 0.43, 1.32);
    transition-delay: 0.1s;

    .products__sort-by-dropdown--open & {
      transform: scale(0.9);
      transition-duration: 0.45s;
      transition-delay: 0;
    }

    &__container {
      position: relative;
      width: 25px;
      height: 16px;
    }

    &__line {
      position: absolute;
      display: block;
      height: 2px;
      background-color: currentColor;
      transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);

      &:nth-child(1) {
        top: 0;
        left: 0;
        width: 25px;
        transform: rotate(0);

        .products__sort-by-dropdown--open & {
          top: 7px;
          transform: rotate(135deg);
        }
      }

      &:nth-child(2) {
        top: 7px;
        left: 4px;
        width: 17px;

        .products__sort-by-dropdown--open & {
          left: 12px;
          width: 0;
        }
      }

      &:nth-child(3) {
        top: 14px;
        left: 8px;
        width: 9px;
        transform: rotate(0);

        .products__sort-by-dropdown--open & {
          top: 7px;
          left: 0;
          width: 25px;
          transform: rotate(-135deg);
        }
      }
    }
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

    .products__sort-by-dropdown--open & {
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
}
</style>
