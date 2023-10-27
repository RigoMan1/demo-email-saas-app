// Composables
import { useProxiedModel } from '../../composables/proxiedModel';
import {
  VSelectionControlGroupSymbol,
  makeVSelectionControlGroupProps,
} from './props';

// Utilities
import { computed, onScopeDispose, provide } from 'vue';
import { genericComponent, getUid, useRender } from '../../util';

export const VSelectionControlGroup = genericComponent()({
  name: 'VSelectionControlGroup',

  props: makeVSelectionControlGroupProps(),

  emits: { 'update:modelValue': (val: true) => val },

  setup(props, { slots }) {
    const modelValue = useProxiedModel(props, 'modelValue');
    // const uid = getUid();
    // const id = computed(() => props.id || `v-selection-control-group-${uid}`);
    // const name = computed(() => props.name || id.value);

    const updateHandlers = new Set<() => void>();
    provide(VSelectionControlGroupSymbol, {
      modelValue,
      forceUpdate: () => {
        updateHandlers.forEach((fn) => fn());
      },
      onForceUpdate: (cb) => {
        updateHandlers.add(cb);
        onScopeDispose(() => {
          updateHandlers.delete(cb);
        });
      },
    });

    useRender(() => (
      <div
        class={[
          'v-selection-control-group',
          { 'v-selection-control-group--inline': props.inline },
          props.class,
        ]}
        style={props.style}
        role={props.type === 'radio' ? 'radiogroup' : undefined}
      >
        {slots.default?.()}
      </div>
    ));

    return {};
  },
});

export type VSelectionControlGroup = InstanceType<
  typeof VSelectionControlGroup
>;
