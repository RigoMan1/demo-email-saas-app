<script lang="ts">
import { computed, defineComponent } from 'vue';
import { makeVCellProps } from './props';

function getGridClass(
  type: 'span' | 'start' | 'end',
  propValue: string | number | boolean,
  flow: 'col' | 'row'
) {
  if (typeof propValue === 'object') {
    const classList = [];
    for (const [breakpoint, typeValue] of Object.entries(propValue)) {
      if (breakpoint === 'base') {
        classList.push(`${flow}-${type}-${typeValue}`);
      } else {
        classList.push(`${breakpoint}:${flow}-${type}-${typeValue}`);
      }
    }
    return classList;
  } else {
    return `${flow}-${type}-${propValue}`;
  }
}

export default defineComponent({
  name: 'VCell',
  props: makeVCellProps(),
  setup(props) {
    const classes = computed(() => {
      const classList: any[] = [];

      const { spanX, startX, endX } = props;
      for (const [type, value] of Object.entries({
        span: spanX,
        start: startX,
        end: endX,
      })) {
        if (value) {
          classList.push(getGridClass(type as any, value as any, 'col'));
        }
      }

      const { spanY, startY, endY } = props;
      for (const [type, value] of Object.entries({
        span: spanY,
        start: startY,
        end: endY,
      })) {
        if (value) {
          classList.push(getGridClass(type as any, value as any, 'row'));
        }
      }

      return classList;
    });

    return { classes };
  },
});
</script>

<template>
  <component
    :is="tag"
    :class="classes"
  >
    <slot></slot>
  </component>
</template>
