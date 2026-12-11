<script setup lang="ts">
const props = defineProps<{
  product: Product;
}>();

const roundedDiscountPercentage: ComputedRef<number> = computed(() => {
  return Math.ceil(props.product.discountPercentage);
});

const discountedPrice: ComputedRef<number> = computed(() => {
  return (
    Math.floor(
      props.product.price * (1 - props.product.discountPercentage / 100) * 100,
    ) / 100
  );
});

const roundedRating: ComputedRef<number> = computed(() => {
  return Math.floor(props.product.rating * 10) / 10;
});
</script>

<template>
  <div class="product-preview-box__wrapper">
    <div class="product-preview-box__container">
      <div class="product-preview-box__header">
        <span class="product-preview-box__discount-percentage">
          -{{ roundedDiscountPercentage }}% off
        </span>

        <NuxtLink
          class="product-preview-box__thumbnail"
          :to="{ name: 'products-id', params: { id: product.id } }"
        >
          <img
            class="product-preview-box__thumbnail__image"
            :class="{
              'product-preview-box__thumbnail__image--out-of-stock':
                product.stock === 0,
            }"
            :src="product.thumbnail"
            :alt="product.description"
          />
        </NuxtLink>

        <div class="product-preview-box__details">
          <NuxtLink
            class="product-preview-box__category"
            :to="{ name: 'categories-id', params: { id: product.category } }"
          >
            {{ product.category }}
          </NuxtLink>

          <div class="product-preview-box__rating">
            <IconStar class="product-preview-box__rating__icon" />
            <span class="product-preview-box__rating__number">
              {{ roundedRating }}
            </span>
          </div>
        </div>
      </div>

      <div class="product-preview-box__body">
        <NuxtLink
          class="product-preview-box__title"
          :to="{ name: 'products-id', params: { id: product.id } }"
        >
          {{ product.title }}
        </NuxtLink>

        <div class="product-preview-box__price-tag">
          <span class="product-preview-box__price">${{ discountedPrice }}</span>
          <span
            v-if="product.discountPercentage > 0"
            class="product-preview-box__old-price"
          >
            ${{ product.price }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.product-preview-box {
  &__wrapper {
    position: relative;
    padding: 32px;
    background-color: rgba(255, 255, 255, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 32px;
    box-shadow:
      0 0 32px rgba(0, 0, 0, 0.075),
      inset 0 1px 0 rgba(255, 255, 255, 0.5),
      inset 0 -1px 0 rgba(255, 255, 255, 0.1),
      inset 0 0 30px 5px rgba(255, 255, 255, 0.2);
    transition: transform 0.25s cubic-bezier(0.39, 0.575, 0.565, 1);

    &:hover {
      transform: scale(1.025);
    }
  }

  &__container {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__header,
  &__body,
  &__footer {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__discount-percentage {
    display: block;
    position: absolute;
    top: 16px;
    right: 16px;
    font-size: 1rem;
    font-weight: bold;
    text-transform: uppercase;
    padding: 8px 16px;
    background: rgba(206, 17, 17, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 32px;
    box-shadow:
      0 0 32px rgba(0, 0, 0, 0.075),
      inset 0 1px 0 rgba(255, 255, 255, 0.5),
      inset 0 -1px 0 rgba(255, 255, 255, 0.1),
      inset 0 0 30px 5px rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(5px);
  }

  &__thumbnail {
    &__image {
      width: 100%;

      &--out-of-stock {
        filter: grayscale(100%);
      }
    }
  }

  &__details {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  &__category {
    position: relative;
    color: rgb(100, 100, 100);
    text-decoration: none;
    text-transform: capitalize;

    &::after {
      content: "";
      display: block;
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 1px;
      background-color: rgb(100, 100, 100);
      transition: width 0.25s cubic-bezier(0.39, 0.575, 0.565, 1);
    }

    &:hover::after {
      width: 100%;
    }
  }

  &__rating {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 4px;

    &__icon {
      width: 24px;
      fill: rgb(227, 179, 48);
    }

    &__number {
      font-size: 1.25rem;
    }
  }

  &__title {
    font-size: 1.25rem;
    color: inherit;
    font-weight: bold;
    text-decoration: none;
  }

  &__price-tag {
    display: flex;
    flex-direction: row;
    gap: 4px;
  }

  &__old-price {
    color: rgb(100, 100, 100);
    text-decoration: line-through;
  }
}
</style>
