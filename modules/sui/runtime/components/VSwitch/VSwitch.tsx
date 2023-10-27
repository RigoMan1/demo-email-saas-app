// Styles
import './VSwitch.css';

// Components
import { VInput } from '../VInput/VInput';
import { VSelectionControl } from '../VSelectionControl/VSelectionControl';
import VIcon from '../VIcon/VIcon.vue';

// Composables
import { makeVSwitchProps } from './props';
import { useFocus } from '../../composables/focus';
import { useProxiedModel } from '../../composables/proxiedModel';

// Utilities
import { computed, ref } from 'vue';
import {
  filterInputAttrs,
  genericComponent,
  getUid,
  useRender,
} from '../../util';

// Types
import type { VInputSlots } from '../VInput/VInput';
import type { VSelectionControlSlots } from '../VSelectionControl/useSelectionControl';

export type VSwitchSlots = VInputSlots & VSelectionControlSlots;

export const VSwitch = genericComponent<VSwitchSlots>()({
  name: 'VSwitch',

  inheritAttrs: false,

  props: makeVSwitchProps(),

  emits: {
    'update:focused': (focused = true) => focused,
    'update:modelValue': () => true,
  },

  setup(props, { attrs, slots }) {
    const model = useProxiedModel(props, 'modelValue');
    const { isFocused, focus, blur } = useFocus(props);
    const control = ref<VSelectionControl>();

    const uid = getUid();
    const id = computed(() => props.id || `switch-${uid}`);

    function onTrackClick(e: Event) {
      e.stopPropagation();
      e.preventDefault();
      control.value?.input?.click();
    }

    useRender(() => {
      const [rootAttrs, controlAttrs] = filterInputAttrs(attrs);
      const [inputProps] = VInput.filterProps(props);
      const [controlProps] = VSelectionControl.filterProps(props);

      return (
        <VInput
          class={['v-switch', props.class]}
          style={props.style}
          {...rootAttrs}
          {...inputProps}
          id={id.value}
          focused={isFocused.value}
        >
          {{
            ...slots,
            default: ({ id, messagesId, isDisabled, isReadonly, isValid }) => (
              <VSelectionControl
                ref={control}
                {...controlProps}
                v-model={model.value}
                id={id.value}
                aria-describedby={messagesId.value}
                type="checkbox"
                aria-checked={model.value}
                disabled={isDisabled}
                readonly={isReadonly}
                onFocus={focus}
                onBlur={blur}
                {...controlAttrs}
              >
                {{
                  ...slots,
                  default: () => (
                    <div
                      class={['v-switch__track']}
                      onClick={onTrackClick}
                    ></div>
                  ),
                  input: ({ inputNode, icon }) => (
                    <>
                      {inputNode}
                      <div
                        class={[
                          'v-switch__thumb',
                          { 'v-switch__thumb--filled': props.loading },
                        ]}
                      >
                        <div>
                          {icon && (
                            <VIcon
                              class={['text-white']}
                              name={icon}
                              scale={'95%'}
                            />
                          )}
                        </div>
                      </div>
                    </>
                  ),
                }}
              </VSelectionControl>
            ),
          }}
        </VInput>
      );
    });

    return {};
  },
});

export type VSwitch = InstanceType<typeof VSwitch>;

export default VSwitch;
