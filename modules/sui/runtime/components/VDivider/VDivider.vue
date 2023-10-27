<script lang="ts">
// Utilities
import { computed, defineComponent } from 'vue';
import { convertToUnit, propsFactory } from '../../util';

type DividerKey =
  | 'borderRightWidth'
  | 'borderTopWidth'
  | 'maxHeight'
  | 'maxWidth';
type DividerStyles = Partial<Record<DividerKey, string>>;

export const makeVDividerProps = propsFactory(
  {
    length: [Number, String],
    thickness: [Number, String],
    vertical: Boolean,
  },
  'VDivider'
);

export default defineComponent({
  name: 'VDivider',

  props: makeVDividerProps(),

  setup(props, { attrs }) {
    const dividerStyles = computed(() => {
      const styles: DividerStyles = {};

      if (props.length) {
        styles[props.vertical ? 'maxHeight' : 'maxWidth'] = convertToUnit(
          props.length
        );
      }

      if (props.thickness) {
        styles[props.vertical ? 'borderRightWidth' : 'borderTopWidth'] =
          convertToUnit(props.thickness);
      }

      return styles;
    });

    return {
      dividerStyles,
      attrs,
    };
  },
});
</script>

<template>
  <hr
    class="v-divider"
    :class="{
      'v-divider--vertical': vertical,
    }"
    :style="dividerStyles"
    :aria-orientation="
      !attrs.role || attrs.role === 'separator'
        ? vertical
          ? 'vertical'
          : 'horizontal'
        : undefined
    "
    :role="`${attrs.role || 'separator'}`"
  />
</template>
