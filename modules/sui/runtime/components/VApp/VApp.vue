<script setup lang="ts">
import { createLayout, makeLayoutProps } from '../../composables/layout';

const props = defineProps({
  ...makeLayoutProps({
    fullHeight: true,
  }),
});

const { layoutClasses, layoutRef } = createLayout(props);
</script>

<template>
  <div
    ref="layoutRef"
    class="v-application"
    :class="[layoutClasses]"
  >
    <div class="v-application__wrap">
      <slot />
    </div>
  </div>
</template>