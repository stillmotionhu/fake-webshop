<template>
  <div class="app__layout app__layout--default">
    <AppLayoutContainer>
      <slot />
    </AppLayoutContainer>
  </div>
</template>

<style lang="scss">
.app__layout {
  &.app__layout--default {
    display: flex;
    flex-direction: row;
    justify-content: center;
  }
}
</style>
