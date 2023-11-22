<script setup lang="ts">
import { makeColorProps, useColor } from '../../composables/color';
import { makeTagProps } from '../../composables/tag';

defineOptions({ name: 'VChip' });

const props = defineProps({
  text: {
    type: [String, Number],
    default: '',
  },
  label: {
    type: Boolean,
    default: false,
  },
  ...makeColorProps(),
  ...makeTagProps({ tag: 'span' }),
});

const { colorClasses } = useColor(props);

const slots = useSlots();
</script>

<template>
  <component
    :is="tag"
    class="v-chip"
    :class="[colorClasses, { 'v-chip--label': props.label }]"
  >
    <span class="v-chip__text">
      <slot>{{ text }}</slot>
    </span>
  </component>
</template>
