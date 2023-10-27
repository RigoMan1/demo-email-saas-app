// Components
import { VLabel } from '../VLabel/VLabel';

// Composables
import {
  useSelectionControl,
  makeVSelectionControlProps,
  SelectionControlSlot,
  VSelectionControlSlots,
} from './useSelectionControl';

// Directives
import { Ripple } from '../../directives/ripple';

// Utilities
import { computed, nextTick, ref, shallowRef } from 'vue';
import {
  filterInputAttrs,
  genericComponent,
  getUid,
  matchesSelector,
  useRender,
} from '../../util';

// Types
import type { GenericProps } from '../../util';

export const VSelectionControl = genericComponent<
  new <T>(
    props: {
      modelValue?: T;
      'onUpdate:modelValue'?: (val: T) => any;
    },
    slots: VSelectionControlSlots
  ) => GenericProps<typeof props, typeof slots>
>()({
  name: 'VSelectionControl',

  directives: { Ripple },

  inheritAttrs: false,

  props: makeVSelectionControlProps(),

  emits: { 'update:modelValue': (val: true) => val },

  setup(props, { attrs, slots }) {
    const { group, model, trueValue, icon } = useSelectionControl(props);
    const uid = getUid();
    const id = computed(() => props.id || `input-${uid}`);
    const isFocused = shallowRef(false);
    const isFocusVisible = shallowRef(false);
    const input = ref<HTMLInputElement>();

    group?.onForceUpdate(() => {
      if (input.value) {
        input.value.checked = model.value;
      }
    });

    function onFocus(e: FocusEvent) {
      isFocused.value = true;
      if (
        matchesSelector(e.target as HTMLElement, ':focus-visible') !== false
      ) {
        isFocusVisible.value = true;
      }
    }

    function onBlur() {
      isFocused.value = false;
      isFocusVisible.value = false;
    }

    function onInput(e: Event) {
      if (props.readonly && group) {
        nextTick(() => group.forceUpdate());
      }
      model.value = (e.target as HTMLInputElement).checked;
    }

    useRender(() => {
      const label = slots.label
        ? slots.label({
            label: props.label,
            props: { for: id.value },
          })
        : props.label;
      const [rootAttrs, inputAttrs] = filterInputAttrs(attrs);

      const inputNode = (
        <input
          ref={input}
          checked={model.value}
          disabled={!!(props.readonly || props.disabled)}
          id={id.value}
          onBlur={onBlur}
          onFocus={onFocus}
          onInput={onInput}
          aria-disabled={!!(props.readonly || props.disabled)}
          type={props.type}
          value={trueValue.value}
          name={props.name}
          aria-checked={props.type === 'checkbox' ? model.value : undefined}
          {...inputAttrs}
        />
      );

      return (
        <div
          class={[
            'v-selection-control',
            {
              'v-selection-control--dirty': model.value,
              'v-selection-control--disabled': props.disabled,
              'v-selection-control--error': props.error,
              'v-selection-control--focused': isFocused.value,
              'v-selection-control--focus-visible': isFocusVisible.value,
              'v-selection-control--inline': props.inline,
            },
            props.class,
          ]}
          {...rootAttrs}
          style={props.style}
        >
          <div class={['v-selection-control__wrapper']}>
            {slots.default?.({})}

            <div
              class={['v-selection-control__input']}
              v-ripple={
                props.ripple && [
                  !props.disabled && !props.readonly,
                  null,
                  ['center', 'circle'],
                ]
              }
            >
              {slots.input?.({
                model,
                inputNode,
                icon: icon.value,
                props: {
                  onFocus,
                  onBlur,
                  id: id.value,
                },
              } satisfies SelectionControlSlot) ?? <>{inputNode}</>}
            </div>
          </div>

          {label && (
            <VLabel
              for={id.value}
              clickable
              onClick={(e: Event) => e.stopPropagation()}
            >
              {label}
            </VLabel>
          )}
        </div>
      );
    });

    return {
      isFocused,
      input,
    };
  },
});

export type VSelectionControl = InstanceType<typeof VSelectionControl>;
