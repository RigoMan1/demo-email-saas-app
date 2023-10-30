// Composables
import { makeComponentProps } from '../../composables/component';

// Utilities
import { genericComponent, propsFactory, useRender } from '../../util';

export const makeVBannerActionsProps = propsFactory(
  {
    color: String,
    density: String,

    ...makeComponentProps(),
  },
  'VBannerActions'
);

export const VBannerActions = genericComponent()({
  name: 'VBannerActions',

  props: makeVBannerActionsProps(),

  setup(props, { slots }) {
    useRender(() => (
      <div
        class={['v-banner-actions', props.class]}
        style={props.style}
      >
        {slots.default?.()}
      </div>
    ));

    return {};
  },
});

export type VBannerActions = InstanceType<typeof VBannerActions>;
