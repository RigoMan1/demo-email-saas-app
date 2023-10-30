<script lang="ts">
import { defineComponent } from 'vue';
// Components
import { VExpansionPanelSymbol } from './VExpansionPanels.vue';
import VExpansionPanelContent from './VExpansionPanelContent.vue';
import VExpansionPanelHeader from './VExpansionPanelHeader.vue';

// Composables
import { useGroupItem } from '../../composables/group';
import { makeVExpansionPanelProps } from './props';

// Utilities
import { provide } from 'vue';
import type { SlotsType } from 'vue';

export default defineComponent({
  name: 'VExpansionPanel',

  components: {
    VExpansionPanelContent,
    VExpansionPanelHeader,
  },

  props: makeVExpansionPanelProps(),

  slots: Object as SlotsType<{
    default: {
      disabled: boolean | undefined;
      expanded: boolean;
      readonly: boolean;
    };
  }>,

  emits: {
    'group:selected': (val: { value: true }) => val.value,
  },

  setup(props) {
    // @ts-ignore
    const groupItem = useGroupItem(props, VExpansionPanelSymbol);

    provide(VExpansionPanelSymbol, groupItem);

    return { groupItem };
  },
});
</script>

<template>
  <component
    :is="tag"
    class="v-expansion-panel"
  >
    <slot
      :disabled="groupItem.disabled.value"
      :expanded="groupItem.isSelected.value"
      :readonly="readonly"
    />
  </component>
</template>
