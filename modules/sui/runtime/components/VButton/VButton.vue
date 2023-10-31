<script setup lang="ts">
// Utilities
import { computed, resolveComponent } from 'vue';

// Directives
import { Ripple as vRipple } from '../../directives/ripple';

// Composables

import { useLocation } from '../../composables/location';
import { useSize } from '../../composables/size';
import { useVariant } from '../../composables/variant';
import { makeVButtonProps } from './props';
import { useColor } from '../../composables/color';
import { useSlots } from 'vue';

defineOptions({ name: 'VButton' });

const props = defineProps(makeVButtonProps());

const { locationStyles } = useLocation(props as any);
const { sizeClasses, sizeStyles } = useSize(props);
const { variantClasses } = useVariant(props);
const { colorClasses } = useColor(props);

const component = computed(() =>
  props.to || props.href ? resolveComponent('NuxtLink') : props.tag
);

const buttonClasses = computed(() => {
  if (props.unstyled) return '';
  return [
    'v-button',
    {
      'v-button--icon': props.icon,
      'v-button--block': props.block,
      'v-button--disabled': props.disabled,
      'v-button--stacked': props.stacked,
      'v-button--loading': props.loading,
    },
    variantClasses.value,
    colorClasses.value,
    sizeClasses.value,
  ];
});

const slots = useSlots();
const hasPrepend = computed(() => !!(props.prependIcon || slots.prepend));
const hasAppend = computed(() => !!(props.appendIcon || slots.append));
const hasIcon = computed(() => !!(props.icon && props.icon !== true));
</script>

<template>
  <component
    :is="component"
    v-ripple="!props.disabled && props.ripple"
    :to="props.to"
    :href="props.href"
    :replace="props.replace"
    :active-class="activeClass"
    :exact-active-class="exactActiveClass"
    :aria-current-value="ariaCurrentValue"
    :class="buttonClasses"
    :style="[locationStyles, sizeStyles]"
    :disabled="props.disabled || undefined"
  >
    <span
      v-if="hasPrepend || props.loading"
      key="prepend"
      class="v-button__prepend"
    >
      <VIcon
        v-if="props.prependIcon && !props.loading"
        :name="props.prependIcon"
        class="v-button__prepend-icon"
      />

      <VProgressCircular
        v-if="props.loading"
        indeterminate
        size="sm"
        thickness="3"
      />
      <slot name="prepend" />
    </span>

    <slot
      v-if="(!!slots.loading || props.loadingText) && props.loading"
      name="loading"
    >
      {{ props.loadingText }}
    </slot>
    <slot v-else>
      <VIcon
        v-if="hasIcon"
        :name="(props.icon as string)"
        :size="props.size"
        class="v-button__icon"
      />

      {{ props.text }}
    </slot>

    <span
      v-if="hasAppend"
      key="append"
      class="v-button__append"
    >
      <VIcon
        v-if="props.appendIcon"
        :name="props.appendIcon"
        class="v-button__append-icon"
      />

      <slot name="append" />
    </span>
  </component>
</template>
