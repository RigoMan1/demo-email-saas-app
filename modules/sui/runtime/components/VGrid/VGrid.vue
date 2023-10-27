<script setup lang="ts">
import { computed } from 'vue';
import { makeVGridProps } from './props';

const props = defineProps(makeVGridProps());

const classes = computed(() => [
  `grid-flow-${props.flow}`,
  `grid-cols-${props.cols}`,
  `grid-rows-${props.rows}`,
  {
    'gap-4 md:gap-6 ': !props.noGutters,
    'gap-0': props.noGutters,
  },
]);
</script>

<template>
  <component
    :is="tag"
    class="grid"
    :class="classes"
  >
    <slot></slot>
  </component>
</template>
