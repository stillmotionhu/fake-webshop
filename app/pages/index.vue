<script setup lang="ts">
/**
 * TO-DO: Clean up this whole page. Looks ugly as hell.
 */
const { data: categoriesData } = await useLazyFetch<Array<Category>>(
  "https://dummyjson.com/products/categories",
);

const products: Ref<Array<Product> | undefined> = ref(undefined);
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
    selectedCategories.value = [...selectedCategories.value, category];

    return;
  }

  selectedCategories.value = selectedCategories.value.filter(
    (selectedCategory: Category) => selectedCategory.slug !== category.slug,
  );
};

const fetchProducts = async (): Promise<void> => {
  try {
    const selectedOrderByValueBits = selectedOrderByValue.value.split("/");

    const productsSortBy = selectedOrderByValueBits[0];
    const productsOrderDirection = selectedOrderByValueBits[1];

    const apiEndpointUrl = `https://dummyjson.com/products?sortBy=${productsSortBy}&order=${productsOrderDirection}&limit=0`;

    const { data } = await useFetch<{
      products: Array<Product>;
      total: number;
      skip: number;
      limit: number;
    }>(apiEndpointUrl, { method: "GET" });

    if (!data.value) {
      return;
    }

    if (!data.value.products) {
      return;
    }

    products.value = data.value.products;
  } catch (error) {
    console.error(
      "There was an error while we tried to load products data: " + error,
    );
  }
};

const filteredProducts: ComputedRef<Array<Product>> = computed(() => {
  if (!products.value) {
    return [];
  }

  const selectedCategoriesSlugs: Array<string> = selectedCategories.value.map(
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

const productsPerPage: Ref<"24" | "48" | "72"> = ref("24");
const totalPages: ComputedRef<number> = computed(() =>
  Math.ceil(filteredProducts.value.length / parseInt(productsPerPage.value)),
);
const currentPage: Ref<number> = ref(1);

const productsOnCurrentPage: ComputedRef<Array<Product>> = computed(() =>
  filteredProducts.value.slice(
    (currentPage.value - 1) * parseInt(productsPerPage.value),
    currentPage.value * parseInt(productsPerPage.value),
  ),
);

const goToPreviousPage = (): void => {
  if (currentPage.value === 1) {
    return;
  }

  currentPage.value = currentPage.value - 1;
};

const goToNextPage = (): void => {
  if (currentPage.value === totalPages.value) {
    return;
  }

  currentPage.value = currentPage.value + 1;
};

const goToPage = (pageNumber: number): void => {
  if (pageNumber < 0 || pageNumber > totalPages.value) {
    return;
  }

  currentPage.value = pageNumber;
};

const goToFirstPage = (): void => {
  currentPage.value = 1;
};

const scrollToTop = (): void => {
  // Scrolling does not always happened, so we needed to wrap it inside a setTimeout function.
  setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 0);
};

watch([selectedOrderByValue], () => {
  fetchProducts();
});

watch(currentPage, () => {
  scrollToTop();
});

watch(
  [
    selectedAvailability,
    selectedCategories,
    selectedOrderByValue,
    productsPerPage,
  ],
  () => {
    goToFirstPage();
    scrollToTop();
  },
);

onMounted(() => {
  fetchProducts();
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
          <ProductsItemsPerPageDropdown v-model:value="productsPerPage" />
          <ProductsSortByDropdown v-model:value="selectedOrderByValue" />
        </div>
      </header>

      <main class="products__list__body">
        <div v-if="filteredProducts.length === 0">No products found.</div>
        <div v-else class="products__list__container">
          <ProductPreviewBox
            v-for="product in productsOnCurrentPage"
            :key="product.id"
            :product="product"
          />
        </div>
      </main>

      <footer class="products__list__footer">
        <ProductsPagination
          :total-pages="totalPages"
          :current-page="currentPage"
          @go-to-previous-page="goToPreviousPage"
          @go-to-next-page="goToNextPage"
          @go-to-page="goToPage"
        />
      </footer>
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

    &__col {
      display: flex;
      flex-direction: row;
      gap: 16px;
    }
  }

  &__container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 32px;

    @media only screen and (max-width: 1600px) {
      & {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media only screen and (max-width: 900px) {
      & {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media only screen and (max-width: 600px) {
      & {
        grid-template-columns: none;
      }
    }
  }

  &__footer {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
