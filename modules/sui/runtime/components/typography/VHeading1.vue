<script setup lang="ts">
import { makeTagProps } from '../../composables/tag';

defineProps({ ...makeTagProps({ tag: 'h1' }) });
</script>

<template>
  <component
    :is="tag"
    class="v-heading v-heading-1"
  >
    <slot></slot>
  </component>
</template>
