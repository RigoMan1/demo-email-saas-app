import { propsFactory } from '../../util'

// Types
import type { PropType } from 'vue';
import type { RippleDirectiveBinding } from '../../directives/ripple';

// Composables
import { makeTagProps } from '../../composables/tag';
import { makeLocationProps } from '../../composables/location';
import { makeRouterProps } from '../../composables/router';
import { makeSizeProps } from '../../composables/size';
import { makeVariantProps } from '../../composables/variant';
import { makeColorProps } from '../../composables/color';


export const makeVButtonProps = propsFactory({
  active: Boolean,
  unstyled: Boolean,
  disabled: Boolean,
  block: Boolean,
  icon: [Boolean, String],
  stacked: Boolean,
  loading: Boolean,
  loadingText: String,
  text: String,
  prependIcon: String,
  appendIcon: String,
  ripple: {
    type: [Boolean, Object] as PropType<RippleDirectiveBinding['value']>,
    default: true,
  },
  ...makeVariantProps(),
  ...makeColorProps(),
  ...makeSizeProps(),
  ...makeLocationProps(),
  ...makeRouterProps(),
  ...makeTagProps({ tag: 'button' }),
}, 'VButton')