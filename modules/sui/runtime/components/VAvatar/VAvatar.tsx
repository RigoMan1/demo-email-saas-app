// Components
import VIcon from '../VIcon/VIcon.vue';

// Composables
import { makeComponentProps } from '../../composables/component';
import { makeSizeProps, useSize } from '../../composables/size';
import { makeTagProps } from '../../composables/tag';
import { makeColorProps, useColor } from '../../composables/color';
import { makeVariantProps, useVariant } from '../../composables/variant';

// Utilities
import { genericComponent, propsFactory, useRender } from '../../util';

export const makeVAvatarProps = propsFactory(
  {
    icon: String,
    image: String,

    ...makeComponentProps(),
    ...makeSizeProps(),
    ...makeTagProps(),
    ...makeColorProps(),
    ...makeVariantProps(),
  },
  'VAvatar'
);

export const VAvatar = genericComponent()({
  name: 'VAvatar',

  props: makeVAvatarProps(),

  setup(props, { slots }) {
    const { sizeClasses, sizeStyles } = useSize(props);
    const { colorClasses } = useColor(props);
    const { variantClasses } = useVariant(props);

    useRender(() => (
      <props.tag
        class={['v-avatar', colorClasses.value, variantClasses.value, sizeClasses.value, props.class]}
        style={[sizeStyles.value, props.style]}
      >
        {props.image ? (
          <img
            key="image"
            src={props.image}
            alt=""
          />
        ) : props.icon ? (
          <VIcon
            key="icon"
            size={null}
            name={props.icon}
          />
        ) : (
          slots.default?.()
        )}
      </props.tag>
    ));

    return {};
  },
});

export type VAvatar = InstanceType<typeof VAvatar>;

export default VAvatar;
