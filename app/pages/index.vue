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

const selectedAvailability: Ref<AvailabilityOptions> = ref("all-items");
const selectedCategories: Ref<Array<Category>> = ref([]);
const selectedOrderByValue: Ref<SortByOptions> = ref("rating/desc");

const setSelectedAvailability = (value: AvailabilityOptions) => {
  selectedAvailability.value = value;
};

const setCategorySelection = (
  category: Category,
  isSelected: boolean,
): void => {
  if (isSelected) {
    selectedCategories.value.push(category);

    return;
  }

  selectedCategories.value = selectedCategories.value.filter(
    (selectedCategory: Category) => selectedCategory.slug !== category.slug,
  );
};

const setOrderByValue = (value: SortByOptions): void => {
  selectedOrderByValue.value = value;
};

const filteredProducts: ComputedRef<Array<Product>> = computed(() => {
  if (!products.value) {
    return [];
  }

  let selectedCategoriesSlugs: Array<string> = selectedCategories.value.map(
    (category: Category) => category.slug,
  );

  let productsFilteredByCategory: Array<Product> = [];

  if (selectedCategories.value.length === 0) {
    productsFilteredByCategory = products.value;
  } else {
    productsFilteredByCategory = products.value.filter((product: Product) =>
      selectedCategoriesSlugs.includes(product.category),
    );
  }

  if (selectedAvailability.value === "all-items") {
    return productsFilteredByCategory;
  }

  return productsFilteredByCategory.filter(
    (product: Product) => product.stock !== 0,
  );
});
</script>

<template>
  <div class="products__wrapper">
    <ProductsSidebar
      :selected-availability="selectedAvailability"
      :categories="categories"
      :selected-categories="selectedCategories"
      @set-selected-availability="setSelectedAvailability"
      @set-category-selection="setCategorySelection"
    />

    <section class="products__list">
      <header class="products__list__header">
        <div class="products__list__header__col">
          <SelectedCategoriesChips
            :selected-categories="selectedCategories"
            @set-category-selection="setCategorySelection"
          />
        </div>
        <div class="products__list__header__col">
          <ProductsSortByDropdown
            :selected-value="selectedOrderByValue"
            @handle-option-selection="setOrderByValue"
          />
        </div>
      </header>

      <main class="products__list__body">
        <div v-if="productsStatus === 'pending'">Loading...</div>
        <template v-else>
          <div v-if="filteredProducts.length === 0">No products found.</div>
          <div v-else class="products__list__container">
            <ProductPreviewBox
              v-for="product in filteredProducts"
              :product="product"
            />
          </div>
        </template>
      </main>

      <footer class="products__list__footer"></footer>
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
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;

  &__header {
    position: sticky;
    top: 32px;
    left: 0;
    z-index: 999;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    height: 64px;
  }

  &__container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 32px;
  }
}
</style>
