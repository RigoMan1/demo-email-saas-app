import VHeading3 from '../typography/VHeading3.vue';

// Composables
import { makeVToolbarProps } from './props'
import { makeComponentProps } from '../../composables/component';

// Utilities
import { computed } from 'vue';
import {
  convertToUnit,
  genericComponent,
  useRender,
} from '../../util';



export type VToolbarSlots = {
  default: never;
  prepend: never;
  append: never;
  title: never;
};

export const VToolbar = genericComponent<VToolbarSlots>()({
  name: 'VToolbar',

  props: {
    ...makeVToolbarProps(),
    ...makeComponentProps(),
  },

  setup(props, { slots }) {
    const contentHeight = computed(() => convertToUnit(props.height));



    useRender(() => {
      const hasTitle = !!(props.title || slots.title);
      return (
        <props.tag
          class={[
            'v-toolbar',
            {
              'v-toolbar--absolute': props.absolute,
            },
            props.class,
          ]}
          style={[props.style]}
        >
          <div
            class="v-toolbar__content"
            style={{ height: convertToUnit(contentHeight.value) }}
          >
            {slots.prepend && (
              <div class="v-toolbar__prepend">{slots.prepend?.()}</div>
            )}

            {hasTitle && (
              <VHeading3 key="title">
                {slots.title?.() || props.title}
              </VHeading3>
            )}

            {slots.default?.()}

            {slots.append && (
              <div class="v-toolbar__append">{slots.append?.()}</div>
            )}
          </div>
        </props.tag>
      );
    });

    return {
      contentHeight,
    };
  },
});

export type VToolbar = InstanceType<typeof VToolbar>;

export default VToolbar;
