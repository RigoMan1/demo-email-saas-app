<script setup lang="ts">
import { makeColorProps, useColor } from '../../composables/color';
import { makeSizeProps, useSize } from '../../composables/size';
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
  ...makeSizeProps(),
  ...makeTagProps({ tag: 'span' }),
});

const { colorClasses } = useColor(props);
const { sizeClasses, sizeStyles } = useSize(props);

const slots = useSlots();
</script>

<template>
  <component
    :is="tag"
    class="v-chip"
    :class="[
      colorClasses,
      sizeClasses,
      { 'v-chip--variant-label': props.label },
    ]"
    :style="sizeStyles"
  >
    <span
      v-if="slots.tooltip"
      class="v-chip__tooltip-indicator"
    />

    <span class="v-chip__text">
      <slot>{{ text }}</slot>
    </span>

    <v-tooltip
      v-if="slots.tooltip"
      activator="parent"
      location="top center"
    >
      <div class="v-tooltip__content">
        <slot name="tooltip" />
      </div>
    </v-tooltip>
  </component>
</template>
