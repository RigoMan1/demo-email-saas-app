import { makeTagProps } from '../../composables/tag';
import { makeLayoutItemProps } from '../../composables/layout';

// Utilities
import { propsFactory } from '../../util';

// Types
import type { PropType } from 'vue';


const locations = ['start', 'end', 'left', 'right', 'top', 'bottom'] as const;

export const makeVNavigationDrawerProps = propsFactory(
  {
    disableResizeWatcher: Boolean,
    disableRouteWatcher: Boolean,
    expandOnHover: Boolean,
    modelValue: {
      type: Boolean as PropType<boolean | null>,
      default: null,
    },
    permanent: Boolean,
    rail: {
      type: Boolean as PropType<boolean | null>,
      default: null,
    },
    railWidth: {
      type: [Number, String],
      default: 56,
    },
    scrim: {
      type: [Boolean, String],
      default: true,
    },
    image: String,
    temporary: Boolean,
    touchless: Boolean,
    width: {
      type: [Number, String],
      default: 256,
    },
    location: {
      type: String as PropType<(typeof locations)[number]>,
      default: 'start',
      validator: (value: any) => locations.includes(value),
    },
    sticky: Boolean,

    ...makeLayoutItemProps(),
    ...makeTagProps({ tag: 'nav' }),
  },
  'VNavigationDrawer'
);
