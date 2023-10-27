// Composables
import { makeComponentProps } from '../../composables/component';
import { useIntersectionObserver } from '../../composables/intersectionObserver';
import { makeLocationProps, useLocation } from '../../composables/location';
import { useProxiedModel } from '../../composables/proxiedModel';
import { makeTagProps } from '../../composables/tag';
import { makeColorProps, useColor } from '../../composables/color';

// Utilities
import { computed, Transition, ref } from 'vue';
import {
  convertToUnit,
  genericComponent,
  propsFactory,
  useRender,
} from '../../util';

type VProgressLinearSlots = {
  default: { value: number; buffer: number };
};

export const makeVProgressLinearProps = propsFactory(
  {
    absolute: Boolean,
    active: {
      type: Boolean,
      default: true,
    },
    bgColor: String,
    bgOpacity: [Number, String],
    bufferValue: {
      type: [Number, String],
      default: 0,
    },
    clickable: Boolean,
    color: String,
    height: {
      type: [Number, String],
      default: 4,
    },
    indeterminate: Boolean,
    max: {
      type: [Number, String],
      default: 100,
    },
    modelValue: {
      type: [Number, String],
      default: 0,
    },
    reverse: Boolean,
    stream: Boolean,
    striped: Boolean,
    rounded: Boolean,

    ...makeColorProps(),
    ...makeComponentProps(),
    ...makeLocationProps({ location: 'top' } as const),
    ...makeTagProps(),
  },
  'VProgressLinear'
);

export const VProgressLinear = genericComponent<VProgressLinearSlots>()({
  name: 'VProgressLinear',

  props: makeVProgressLinearProps(),

  emits: {
    'update:modelValue': (value: number) => true,
  },

  setup(props, { slots }) {
    const progress = useProxiedModel(props, 'modelValue');
    const isRtl = ref(false);
    const { colorClasses } = useColor(props);
    const { locationStyles } = useLocation(props);
    const { intersectionRef, isIntersecting } = useIntersectionObserver();

    const max = computed(() => parseInt(props.max, 10));
    const height = computed(() => parseInt(props.height, 10));
    const normalizedBuffer = computed(
      () => (parseFloat(props.bufferValue) / max.value) * 100
    );
    const normalizedValue = computed(
      () => (parseFloat(progress.value) / max.value) * 100
    );
    const isReversed = computed(() => isRtl.value !== props.reverse);
    const transition = computed(() =>
      props.indeterminate ? 'fade-transition' : 'slide-x-transition'
    );
    const opacity = computed(() => {
      return props.bgOpacity == null
        ? props.bgOpacity
        : parseFloat(props.bgOpacity);
    });

    function handleClick(e: MouseEvent) {
      if (!intersectionRef.value) return;

      const { left, right, width } =
        intersectionRef.value.getBoundingClientRect();
      const value = isReversed.value
        ? width - e.clientX + (right - width)
        : e.clientX - left;

      progress.value = Math.round((value / width) * max.value);
    }

    useRender(() => (
      <props.tag
        ref={intersectionRef}
        class={[
          'v-progress-linear',
          {
            'v-progress-linear--absolute': props.absolute,
            'v-progress-linear--active': props.active && isIntersecting.value,
            'v-progress-linear--reverse': isReversed.value,
            'v-progress-linear--rounded': props.rounded,
            'v-progress-linear--rounded-bar': props.rounded,
            'v-progress-linear--striped': props.striped,
          },
          colorClasses.value,
          props.class,
        ]}
        style={[
          {
            bottom: props.location === 'bottom' ? 0 : undefined,
            top: props.location === 'top' ? 0 : undefined,
            height: props.active ? convertToUnit(height.value) : 0,
            '--v-progress-linear-height': convertToUnit(height.value),
            ...locationStyles.value,
          },
          props.style,
        ]}
        role="progressbar"
        aria-hidden={props.active ? 'false' : 'true'}
        aria-valuemin="0"
        aria-valuemax={props.max}
        aria-valuenow={props.indeterminate ? undefined : normalizedValue.value}
        onClick={props.clickable && handleClick}
      >
        {props.stream && (
          <div
            key="stream"
            class={['v-progress-linear__stream']}
            style={{
              [isReversed.value ? 'left' : 'right']: convertToUnit(
                -height.value
              ),
              borderTop: `${convertToUnit(height.value / 2)} dotted`,
              opacity: opacity.value,
              top: `calc(50% - ${convertToUnit(height.value / 4)})`,
              width: convertToUnit(100 - normalizedBuffer.value, '%'),
              '--v-progress-linear-stream-to': convertToUnit(
                height.value * (isReversed.value ? 1 : -1)
              ),
            }}
          />
        )}

        <div
          class={['v-progress-linear__background']}
          style={[
            {
              opacity: opacity.value,
              width: convertToUnit(
                !props.stream ? 100 : normalizedBuffer.value,
                '%'
              ),
            },
          ]}
        />

        <Transition name={transition.value}>
          {!props.indeterminate ? (
            <div
              class={['v-progress-linear__determinate']}
              style={[{ width: convertToUnit(normalizedValue.value, '%') }]}
            />
          ) : (
            <div class="v-progress-linear__indeterminate">
              {['long', 'short'].map((bar) => (
                <div
                  key={bar}
                  class={['v-progress-linear__indeterminate', bar]}
                />
              ))}
            </div>
          )}
        </Transition>

        {slots.default && (
          <div class="v-progress-linear__content">
            {slots.default({
              value: normalizedValue.value,
              buffer: normalizedBuffer.value,
            })}
          </div>
        )}
      </props.tag>
    ));

    return {};
  },
});

export type VProgressLinear = InstanceType<typeof VProgressLinear>;

export default VProgressLinear;
