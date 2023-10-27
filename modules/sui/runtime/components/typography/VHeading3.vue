<script setup lang="ts">
import { makeTagProps } from '../../composables/tag';

defineProps({ ...makeTagProps({ tag: 'h3' }) });
</script>

<template>
  <component
    :is="tag"
    class="v-heading v-heading-3"
  >
    <slot></slot>
  </component>
</template>
