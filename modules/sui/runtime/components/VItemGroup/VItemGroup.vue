<script lang="ts">
// Composables
import { useGroup } from '../../composables/group';
import { makeVItemGroupProps } from './props';

// Utilities
import { defineComponent } from 'vue';

export const VItemGroupSymbol = Symbol.for('sui:v-item-group');

export default defineComponent({
  name: 'VItemGroup',

  props: makeVItemGroupProps(),

  emits: {
    'update:modelValue': (value: any) => value,
  },

  setup(props) {
    const { isSelected, select, next, prev, selected } = useGroup(
      props,
      VItemGroupSymbol
    );

    return { isSelected, select, next, prev, selected, props };
  },
});
</script>

<template>
  <component
    :is="props.tag"
    class="v-item-group"
  >
    <slot
      :is-selected="isSelected"
      :select="select"
      :next="next"
      :prev="prev"
      :selected="selected"
    />
  </component>
</template>
