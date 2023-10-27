// Composables
import { makeComponentProps } from '../../composables/component';
import { makeTagProps } from '../../composables/tag';

// Utilities
import { genericComponent, propsFactory, useRender } from '../../util';

export const makeVListSubheaderProps = propsFactory(
  {
    sticky: Boolean,
    title: String,

    ...makeComponentProps(),
    ...makeTagProps(),
  },
  'VListSubheader'
);

export const VListSubheader = genericComponent()({
  name: 'VListSubheader',

  props: makeVListSubheaderProps(),

  setup(props, { slots }) {
    useRender(() => {
      const hasText = !!(slots.default || props.title);

      return (
        <props.tag
          class={[
            'v-list-subheader',
            {
              'v-list-subheader--sticky': props.sticky,
            },

            props.class,
          ]}
          style={[props.style]}
        >
          {hasText && (
            <div class="v-list-subheader__text">
              {slots.default?.() ?? props.title}
            </div>
          )}
        </props.tag>
      );
    });

    return {};
  },
});

export type VListSubheader = InstanceType<typeof VListSubheader>;

export default VListSubheader;
