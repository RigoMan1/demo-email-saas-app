import type { PropType } from 'vue';
import { makeLayoutItemProps } from '../../composables/layout';
import { makeScrollProps } from '../../composables/scroll';
import { makeVToolbarProps } from '../VToolbar/props';

import { propsFactory } from '../../util';

export const makeVAppBarProps = propsFactory({
  scrollBehavior: {
    type: String as PropType<
      'hide' | 'fade-image' | 'custom' | (string & {})
    >,
    default: undefined,
  },
  modelValue: {
    type: Boolean,
    default: true,
  },
  location: {
    type: String as PropType<'top' | 'bottom'>,
    default: 'top',
    validator: (value: any) => ['top', 'bottom'].includes(value),
  },
  ...makeScrollProps(),
  ...makeVToolbarProps(),
  ...makeLayoutItemProps(),

  height: {
    type: [Number, String],
    default: 64,
  },
}, 'VAppBar');
