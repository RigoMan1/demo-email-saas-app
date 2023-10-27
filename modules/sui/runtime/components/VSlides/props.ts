import { propsFactory } from '../../util';
import { makeGroupItemProps } from '../../composables/group';
import { makeLazyProps } from '../../composables/lazy';

import type { PropType } from 'vue';
import { makeTagProps } from '../../composables/tag';
import type { TouchHandlers } from '../../directives/touch';

export const makeVSlideProps = propsFactory(
  {
    reverseTransition: {
      type: [Boolean, String],
      default: undefined,
    },
    transition: {
      type: [Boolean, String],
      default: undefined,
    },

    ...makeGroupItemProps(),
    ...makeLazyProps(),
  },
  'VSlide'
);

export const makeVSlidesProps = propsFactory(
  {
    continuous: Boolean,
    reverse: Boolean,
    touch: {
      type: [Object, Boolean] as PropType<boolean | TouchHandlers>,
      default: undefined,
    },
    direction: {
      type: String as PropType<'horizontal' | 'vertical'>,
      default: 'horizontal',
    },
    selectedClass: {
      type: String,
      default: 'v-slides-item--active',
    },
    modelValue: null,
    disabled: Boolean,
    ...makeTagProps(),
  },
  'VSlides'
);