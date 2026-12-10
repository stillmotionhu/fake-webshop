<script setup lang="ts">
const { status: productsStatus, data: productsData } = await useLazyFetch<{
  products: Array<Product>;
}>("https://dummyjson.com/products?limit=0");
const { status: categoriesStatus, data: categoriesData } = await useLazyFetch<
  Array<Category>
>("https://dummyjson.com/products/categories");

const products: ComputedRef<Array<Product> | undefined> = computed(
  () => productsData.value?.products,
);
const categories: ComputedRef<Array<Category> | undefined> = computed(
  () => categoriesData.value,
);
</script>

<template>
  <div class="products__wrapper">
    <ProductsSidebar :categories="categories" />

    <section class="products__list">
      <div v-if="productsStatus === 'pending'">Loading...</div>
      <template v-else>
        <div v-if="typeof products === 'undefined'">No products found.</div>
        <div v-else class="products__list__container">
          <ProductPreviewBox v-for="product in products" :product="product" />
        </div>
      </template>
    </section>
  </div>
</template>

<style lang="scss">
.products__wrapper {
  display: flex;
  flex-direction: row;
  gap: 32px;
  padding: 64px 0;
}

.products__list {
  width: 100%;
}

.products__list__container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
}
</style>
