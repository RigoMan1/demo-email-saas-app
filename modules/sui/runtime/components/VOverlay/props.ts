import { propsFactory } from '../../util/propsFactory'
import type { PropType } from 'vue'

import { makeLocationStrategyProps } from './locationStrategies';
import { makeTransitionProps } from '../../composables/transition';
import { makeScrollStrategyProps } from './scrollStrategies';
import { makeActivatorProps } from './useActivator';
import { makeLazyProps } from '../../composables/lazy';

export const makeVOverlayProps = propsFactory(
  {
    absolute: Boolean,
    attach: [Boolean, String, Object] as PropType<boolean | string | Element>,
    closeOnBack: {
      type: Boolean,
      default: true,
    },
    contained: Boolean,
    contentClass: null,
    contentProps: null,
    disabled: Boolean,
    noClickAnimation: Boolean,
    modelValue: Boolean,
    persistent: Boolean,
    scrim: {
      type: [Boolean, String],
      default: true,
    },
    zIndex: {
      type: [Number, String],
      default: 2000,
    },

    ...makeActivatorProps(),
    ...makeLazyProps(),
    ...makeLocationStrategyProps(),
    ...makeScrollStrategyProps(),
    ...makeTransitionProps(),
  },
  'VOverlay'
);