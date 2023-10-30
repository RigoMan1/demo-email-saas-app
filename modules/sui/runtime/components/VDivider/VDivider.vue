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
    text: String,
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

    const tag = computed(() => (props.text ? 'span' : 'hr'));

    return {
      dividerStyles,
      attrs,

      tag,
    };
  },
});
</script>

<template>
  <component
    :is="tag"
    class="v-divider"
    :class="{
      'v-divider--vertical': vertical,
      'v-divider--text': text,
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
  >
    {{ text }}
  </component>
</template>
