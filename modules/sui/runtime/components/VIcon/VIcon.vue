<script lang="ts">
import { defineComponent, computed, ref, Text } from 'vue';
import { makeSizeProps, useSize } from '../../composables/size';
import { flattenFragments } from '../../util';

export default defineComponent({
  name: 'VIcon',
  props: {
    name: {
      type: String,
      default: undefined,
    },
    ...makeSizeProps(),
  },
  setup(props, { slots }) {
    const { sizeClasses, sizeStyles } = useSize(props);

    const slotIcon = ref<string>();
    const slotValue = slots.default?.();
    if (slotValue) {
      slotIcon.value = flattenFragments(slotValue).filter(
        (node) =>
          node.type === Text &&
          node.children &&
          typeof node.children === 'string'
      )[0]?.children as string;
    }

    const icon = computed(() => props.name || slotIcon.value);

    return {
      sizeClasses,
      sizeStyles,
      icon,
    };
  },
});
</script>

<template>
  <span
    :class="['v-icon', icon, sizeClasses]"
    :style="sizeStyles"
  >
    <slot />
  </span>
</template>
