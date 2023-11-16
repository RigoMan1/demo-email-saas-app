// Components
import VIcon from '../VIcon/VIcon.vue';
import { VMessages } from './VMessages';

// Composables
import { makeVInputProps } from './props';

// Utilities
import { computed } from 'vue';
import { genericComponent, getUid, useRender, wrapInArray } from '../../util';

// Types
import type { ComputedRef } from 'vue';
import type { VMessageSlot } from './VMessages';

export interface VInputSlot {
  id: ComputedRef<string>;
  messagesId: ComputedRef<string>;
}

export type VInputSlots = {
  default: VInputSlot;
  label: VInputSlot;
  labelHint: VInputSlot;
  prepend: VInputSlot;
  append: VInputSlot;
  details: VInputSlot;
  message: VMessageSlot;
};

export const VInput = genericComponent<VInputSlots>()({
  name: 'VInput',

  props: {
    ...makeVInputProps(),
  },

  emits: {
    'update:modelValue': (val: true) => val,
  },

  setup(props, { slots }) {
    const uid = getUid();
    const id = computed(() => props.id || `input-${uid}`);
    const messagesId = computed(() => `${id.value}-messages`);

    const slotProps = computed<VInputSlot>(() => ({
      id,
      messagesId,
      isDisabled: props.disabled,
      isReadonly: props.readonly,
      isValid: !props.error,
    }));

    const hasErrors = computed(() => props.errorMessages?.length);

    const errorMessages = computed(() => {
      return props.errorMessages?.length
        ? wrapInArray(props.errorMessages).slice(
            0,
            Math.max(0, +props.maxErrors)
          )
        : [];
    });

    const messages = computed(() => {
      if (hasErrors.value) {
        return errorMessages.value;
      } else if (props.hint && (props.persistentHint || props.focused)) {
        return props.hint;
      } else {
        return props.messages;
      }
    });

    useRender(() => {
      const hasLabel = !!(slots.label || props.label);
      const hasPrepend = !!(slots.prepend || props.prependIcon);
      const hasAppend = !!(slots.append || props.appendIcon);
      const hasMessages = messages.value.length > 0;
      const hasDetails =
        !props.hideDetails ||
        (props.hideDetails === 'auto' && (hasMessages || !!slots.details));

      return (
        <div
          class={[
            'v-input',
            `v-input--${props.direction}`,
            {
              'v-input--center-affix': props.centerAffix,
              'v-input--error': hasErrors.value || props.error,
              'v-input--dirty': props.dirty,
              'v-input--disabled': props.disabled,
              'v-input--readonly': props.readonly,
            },
            props.class,
          ]}
          style={props.style}
        >
          {hasLabel && (
            <div class="v-input__label">
              <v-label>{slots.label?.(slotProps.value) || props.label}</v-label>

              {slots.labelHint?.(slotProps.value)}
            </div>
          )}

          {hasPrepend && (
            <div
              key="prepend"
              class="v-input__prepend"
            >
              {slots.prepend?.(slotProps.value)}

              {props.prependIcon && (
                <VIcon
                  key="prepend-icon"
                  size={null}
                  name={props.prependIcon}
                />
              )}
            </div>
          )}

          {slots.default && (
            <div class="v-input__control">
              {slots.default?.(slotProps.value)}
            </div>
          )}

          {hasAppend && (
            <div
              key="append"
              class="v-input__append"
            >
              {props.appendIcon && (
                <VIcon
                  key="append-icon"
                  size={null}
                  name={props.appendIcon}
                />
              )}

              {slots.append?.(slotProps.value)}
            </div>
          )}

          {hasDetails && (
            <div class={[
              'v-input__details',
              {
                'v-input__details--error': hasErrors.value,
              }
            ]}>
              <VMessages
                id={messagesId.value}
                active={hasMessages}
                messages={messages.value}
                v-slots={{ message: slots.message }}
              />

              {slots.details?.(slotProps.value)}
            </div>
          )}
        </div>
      );
    });
  },
});

export type VInput = InstanceType<typeof VInput>;

export default VInput;
