<script setup lang="ts">
import { makeTagProps } from '../../composables/tag';

defineProps({ ...makeTagProps({ tag: 'h2' }) });
</script>

<template>
  <component
    :is="tag"
    class="v-heading v-heading-2"
  >
    <slot></slot>
  </component>
</template>
