<script setup lang="ts">
const value = defineModel<string>("value", { required: true });

const ITEMS_PER_PAGE_OPTIONS: Array<IDropdownItem> = [
  {
    value: "24",
    label: "24",
  },
  {
    value: "48",
    label: "48",
  },
  {
    value: "72",
    label: "72",
  },
];
</script>

<template>
  <Dropdown v-model:value="value" :items="ITEMS_PER_PAGE_OPTIONS" />
</template>
