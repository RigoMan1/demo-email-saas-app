// Components
import { VBannerActions } from './VBannerActions';
import VIcon from '../VIcon/VIcon.vue';

// Composables
import { makeComponentProps } from '../../composables/component';
import { makeLocationProps, useLocation } from '../../composables/location';
import { makeColorProps, useColor } from '../../composables/color';
import { makeVariantProps, useVariant } from '../../composables/variant';

import { makeTagProps } from '../../composables/tag';

import { genericComponent, propsFactory, useRender } from '../../util';

export type VBannerSlots = {
  default: never;
  prepend: never;
  actions: never;
};

export const makeVBannerProps = propsFactory(
  {
    icon: String,
    sticky: Boolean,
    text: String,

    ...makeComponentProps(),
    ...makeLocationProps(),
    ...makeTagProps(),
    ...makeColorProps(),
    ...makeVariantProps(),
  },
  'VBanner'
);

export const VBanner = genericComponent<VBannerSlots>()({
  name: 'VBanner',

  props: makeVBannerProps(),

  setup(props, { slots }) {
    const { locationStyles } = useLocation(props);
    const {colorClasses} = useColor(props);
    const {variantClasses} = useVariant(props);

    useRender(() => {
      const hasPrependMedia = !!props.icon;
      const hasPrepend = !!(hasPrependMedia || slots.prepend);

      return (
        <props.tag
          class={[
            'v-banner',
            {
              'v-banner--sticky': props.sticky,
            },

            colorClasses.value,
            variantClasses.value,
            props.class,
          ]}
          style={[locationStyles.value, props.style]}
          role="banner"
        >
          {hasPrepend && (
            <div
              key="prepend"
              class="v-banner__prepend"
            >
              {props.icon && (
                <VIcon
                  key="icon"
                  name={props.icon}
                />
              )}

              {slots.prepend?.()}
            </div>
          )}

          <div class="v-banner__content">
            <p
              class={['v-banner-text']}
              key="text"
            >
              {slots.default?.() ?? props.text}
            </p>
          </div>

          {slots.actions && (
            <VBannerActions
              key="actions"
              v-slots:default={slots.actions}
            />
          )}
        </props.tag>
      );
    });
  },
});

export type VBanner = InstanceType<typeof VBanner>;

export default VBanner;
