<script lang="ts">
import { computed } from 'vue';
import { convertToUnit } from '../../util';
import { makeVToolbarProps } from './props';

export default {
  name: 'VToolbar',

  props: makeVToolbarProps(),

  setup(props, { attrs }) {
    const contentHeight = computed(() => convertToUnit(props.height));

    return {
      contentHeight,
      attrs,
    };
  },
};
</script>

<template>
  <component
    :is="tag"
    class="v-toolbar"
    :class="{ 'v-toolbar--absolute': absolute }"
    :style="{ height: contentHeight }"
  >
    <slot />
  </component>
</template>
