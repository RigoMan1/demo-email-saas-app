<script setup lang="ts">
import { makeTagProps } from '../../composables/tag';

defineProps({ ...makeTagProps({ tag: 'h5' }) });
</script>

<template>
  <component
    :is="tag"
    class="v-heading v-heading-5"
  >
    <slot></slot>
  </component>
</template>
