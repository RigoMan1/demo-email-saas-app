// Composables
import { makeVMessagesProps } from './props';
import { MaybeTransition } from '../../composables/transition';

// Utilities
import { computed } from 'vue';
import { genericComponent, useRender, wrapInArray } from '../../util';

export type VMessageSlot = {
  message: string;
};

export type VMessagesSlots = {
  message: VMessageSlot;
};

export const VMessages = genericComponent<VMessagesSlots>()({
  name: 'VMessages',

  props: makeVMessagesProps(),

  setup(props, { slots }) {
    const messages = computed(() => wrapInArray(props.messages));

    useRender(() => (
      <MaybeTransition
        transition={props.transition}
        tag="div"
        class={['v-messages', props.class]}
        style={[props.style]}
        role="alert"
        aria-live="polite"
      >
        {props.active &&
          messages.value.map((message, i) => (
            <div
              class="v-messages__message"
              key={`${i}-${messages.value}`}
            >
              {slots.message ? slots.message({ message }) : message}
            </div>
          ))}
      </MaybeTransition>
    ));

    return {};
  },
});

export type VMessages = InstanceType<typeof VMessages>;
