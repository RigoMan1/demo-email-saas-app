<script lang="ts">
import { defineComponent } from 'vue';
// Components
import { VExpansionPanelSymbol } from './VExpansionPanels.vue';
import VExpandTransition from '../transitions/VExpandTransition.vue';

// Composables
import { useLazy } from '../../composables/lazy';
import { makeVExpansionPanelContentProps } from './props';

// Utilities
import { inject } from 'vue';

export default defineComponent({
  name: 'VExpansionPanelContent',

  components: { VExpandTransition },

  inheritAttrs: false,

  props: makeVExpansionPanelContentProps(),

  setup(props, { slots }) {
    const expansionPanel = inject(VExpansionPanelSymbol);

    if (!expansionPanel)
      throw new Error(
        '[SUI] v-expansion-panel-text needs to be placed inside v-expansion-panel'
      );

    const { hasContent, onAfterLeave } = useLazy(
      props,
      expansionPanel.isSelected
    );

    return { expansionPanel, hasContent, onAfterLeave, slots };
  },
});
</script>

<template>
  <VExpandTransition @after-leave="onAfterLeave">
    <div
      v-show="expansionPanel.isSelected.value"
      class="v-expansion-panel-content"
    >
      <template v-if="slots.default && hasContent">
        <div
          v-bind="$attrs"
          class="v-expansion-panel-content__wrapper"
        >
          <slot />
        </div>
      </template>
    </div>
  </VExpandTransition>
</template>
