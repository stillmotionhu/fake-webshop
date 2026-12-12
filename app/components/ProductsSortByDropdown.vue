<script setup lang="ts">
const value = defineModel<string>("value", { required: true });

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
</script>

<template>
  <Dropdown v-model:value="value" :items="SORT_BY_OPTIONS_ITEMS">
    <template #trigger>
      <div class="products__sort-by-dropdown__trigger__wrapper">
        <div class="products__sort-by-dropdown__trigger__container">
          <span
            v-for="(_, index) in Array.from({ length: 3 })"
            :key="index"
            class="products__sort-by-dropdown__trigger__line"
          ></span>
        </div>
      </div>
    </template>
  </Dropdown>
</template>

<style lang="scss">
.products__sort-by-dropdown__trigger {
  &__wrapper {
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

    .dropdown[data-is-open="true"] & {
      transform: scale(0.9);
      transition-duration: 0.45s;
      transition-delay: 0;
    }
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
    transition-delay: 0.1s;

    .dropdown[data-is-open="true"] & {
      transition-delay: 0;
    }

    &:nth-child(1) {
      top: 0;
      left: 0;
      width: 25px;
      transform: rotate(0);

      .dropdown[data-is-open="true"] & {
        top: 7px;
        transform: rotate(135deg);
      }
    }

    &:nth-child(2) {
      top: 7px;
      left: 4px;
      width: 17px;

      .dropdown[data-is-open="true"] & {
        left: 12px;
        width: 0;
      }
    }

    &:nth-child(3) {
      top: 14px;
      left: 8px;
      width: 9px;
      transform: rotate(0);

      .dropdown[data-is-open="true"] & {
        top: 7px;
        left: 0;
        width: 25px;
        transform: rotate(-135deg);
      }
    }
  }
}
</style>
