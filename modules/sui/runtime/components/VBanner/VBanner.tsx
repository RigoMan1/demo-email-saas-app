// Components
import VButton from '../VButton/VButton.vue';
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
    closeable: Boolean,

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

  emits: ['click:close'],

  setup(props, { slots, emit }) {
    const { locationStyles } = useLocation(props);
    const { colorClasses } = useColor(props);
    const { variantClasses } = useVariant(props);

    function handleClose() {
      emit('click:close');
    }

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
          {props.closeable && (
            <VButton
              class={'v-banner__close'}
              location="top right"
              size="sm"
              variant={'text'}
              icon="i-heroicons-x-mark"
              onClick={handleClose}
            />
          )}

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

          {slots.actions ||
            (props.closeable && (
              <div
                class={['v-banner-actions', props.class]}
                style={props.style}
              >
                {slots.actions?.()}
              </div>
            ))}
        </props.tag>
      );
    });
  },
});

export type VBanner = InstanceType<typeof VBanner>;

export default VBanner;
