<script setup lang="ts">
import { makeTagProps } from '../../composables/tag';

defineProps({ ...makeTagProps({ tag: 'h4' }) });
</script>

<template>
  <component
    :is="tag"
    class="v-heading v-heading-4"
  >
    <slot></slot>
  </component>
</template>
