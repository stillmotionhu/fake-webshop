<script setup lang="ts">
defineProps<{
  totalPages: number;
  currentPage: number;
}>();

defineEmits<{
  goToPreviousPage: [];
  goToNextPage: [];
  goToPage: [pageNumber: number];
}>();
</script>

<template>
  <div class="products__pagination">
    <ul class="products__pagination__list">
      <button
        class="products__pagination__button products__pagination__button--previous"
        :disabled="currentPage === 1"
        @click="$emit('goToPreviousPage')"
      >
        <IconChevronLeft class="products__pagination__button__icon" />
      </button>

      <li
        v-for="index in Array.from({ length: totalPages }, (_, i) => i + 1)"
        class="products__pagination__item"
        :class="{
          'products__pagination__item--selected': currentPage === index,
        }"
        @click="$emit('goToPage', index)"
      >
        <span class="products__pagination__item__text">{{ index }}</span>
      </li>

      <button
        class="products__pagination__button products__pagination__button--next"
        :disabled="currentPage === totalPages"
        @click="$emit('goToNextPage')"
      >
        <IconChevronRight class="products__pagination__button__icon" />
      </button>
    </ul>
  </div>
</template>

<style lang="scss">
.products__pagination {
  display: flex;
  flex-direction: row;
  gap: 16px;
  align-items: center;
  height: 64px;
  width: fit-content;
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

  &__button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 52px;
    height: 52px;
    background: transparent;
    border: 0;
    cursor: pointer;

    &:disabled {
      color: rgb(125, 125, 125);
      cursor: text;
    }

    &__icon {
      height: 16px;
      fill: currentColor;
      transition: fill 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }
  }

  &__list {
    display: flex;
    flex-direction: row;
    gap: 4px;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  &__item {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 52px;
    width: 52px;
    cursor: pointer;

    &::before {
      content: "";
      position: absolute;
      height: 52px;
      width: 52px;
      border-radius: 26px;
      background-color: rgba(255, 255, 255, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 32px;
      box-shadow:
        0 0 32px rgba(0, 0, 0, 0.1),
        inset 0 1px 0 rgba(255, 255, 255, 0.5),
        inset 0 -1px 0 rgba(255, 255, 255, 0.1),
        inset 0 0 30px 5px rgba(255, 255, 255, 0.2);
      z-index: -1;
      transform: scale(0);
      transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      transition-delay: 0.1s;
    }

    &--selected::before {
      transform: scale(1);
      transition-delay: 0;
    }

    &__text {
      font-weight: 400;
      color: currentColor;
      transition: color 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      transition-delay: 0.1s;

      .products__pagination__item--selected & {
        font-weight: 600;
        color: var(--input-accent-color);
        transition-delay: 0;
      }
    }
  }
}
</style>
