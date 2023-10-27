<script setup lang="ts">
import { useLayout } from "../../composables/layout";
import { useSsrBoot } from "../../composables/ssrBoot";
import { makeTagProps } from "../../composables/tag";

defineProps({
  scrollable: Boolean,
  ...makeTagProps({ tag: "main" }),
});
const { mainStyles } = useLayout();
const { ssrBootStyles } = useSsrBoot();
</script>

<template>
  <component
    :is="tag"
    class="v-main"
    :class="{
      'v-main--scrollbar': scrollable,
    }"
    :style="[mainStyles, ssrBootStyles]"
  >
    <template v-if="scrollable">
      <div class="v-main__scroller">
        <slot />
      </div>
    </template>
    <template v-else><slot /></template>
  </component>
</template>