<script setup lang="ts">
import { makeTagProps } from '../../composables/tag';

defineProps({ ...makeTagProps({ tag: 'h6' }) });
</script>

<template>
  <component
    :is="tag"
    class="v-heading v-heading-6"
  >
    <slot></slot>
  </component>
</template>
