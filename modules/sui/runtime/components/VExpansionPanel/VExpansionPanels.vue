<script lang="ts">
import { defineComponent } from 'vue';

// Composables
import { useGroup } from '../../composables/group';
import { makeVExpansionPanelsProps } from './props';

// Types
import type { InjectionKey } from 'vue';
import type { GroupItemProvide } from '../../composables/group';

export const VExpansionPanelSymbol: InjectionKey<GroupItemProvide> = Symbol.for(
  'sui:v-expansion-panel'
);

export default defineComponent({
  name: 'VExpansionPanels',

  props: makeVExpansionPanelsProps(),

  emits: {
    'update:modelValue': (val = true) => val,
  },

  setup(props) {
    // @ts-ignore
    useGroup(props, VExpansionPanelSymbol);
  },
});
</script>

<template>
  <component
    :is="tag"
    class="v-expansion-panels"
  >
    <slot />
  </component>
</template>
