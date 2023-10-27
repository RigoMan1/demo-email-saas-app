// Composables
import { makeGroupItemProps } from '../../composables/group';
import { makeLazyProps } from '../../composables/lazy';
import { makeTagProps } from '../../composables/tag';
import { makeGroupProps } from '../../composables/group';

// Utilities
import { propsFactory } from '../../util';

// Types
import type { PropType } from 'vue';
import type { RippleDirectiveBinding } from '../../directives/ripple';


export const makeVExpansionPanelsProps = propsFactory(
  {
    readonly: Boolean,

    ...makeGroupProps(),
    ...makeTagProps(),
  },
  'VExpansionPanels'
);

export const makeVExpansionPanelHeaderProps = propsFactory(
  {
    ripple: {
      type: [Boolean, Object] as PropType<RippleDirectiveBinding['value']>,
      default: false,
    },
    readonly: Boolean,
  },
  'VExpansionPanelHeader'
);

export const makeVExpansionPanelProps = propsFactory(
  {
    ...makeGroupItemProps(),
    ...makeLazyProps(),
    ...makeTagProps(),
    ...makeVExpansionPanelHeaderProps(),
  },
  'VExpansionPanel'
);


export const makeVExpansionPanelContentProps = propsFactory(
  { ...makeLazyProps() },
  'VExpansionPanelText'
);


