<script lang="ts">
import { defineComponent, inject } from 'vue';

import { makeVExpansionPanelHeaderProps } from './props';

// Components
import { VExpansionPanelSymbol } from './VExpansionPanels.vue';

// Directives
import { Ripple } from '../../directives/ripple';

export default defineComponent({
  name: 'VExpansionPanelHeader',

  directives: { Ripple },

  props: makeVExpansionPanelHeaderProps(),

  setup() {
    const expansionPanel = inject(VExpansionPanelSymbol);

    if (!expansionPanel)
      throw new Error(
        '[SUI] v-expansion-panel-header needs to be placed inside v-expansion-panel'
      );

    return { expansionPanel };
  },
});
</script>

<template>
  <button
    v-ripple="ripple"
    type="button"
    class="v-expansion-panel-header"
    :tabindex="expansionPanel.disabled.value ? -1 : undefined"
    :aria-expanded="expansionPanel.isSelected.value"
    :disabled="expansionPanel.disabled.value"
    @click="!readonly ? expansionPanel.toggle() : undefined"
  >
    <slot />
  </button>
</template>
