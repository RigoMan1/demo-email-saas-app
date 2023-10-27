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

defineOptions({ name: 'VButton' });

const props = defineProps(makeVButtonProps());

const { locationStyles } = useLocation(props as any);
const { sizeClasses, sizeStyles } = useSize(props);
const { variantClasses } = useVariant(props);
const { colorClasses } = useColor(props);

const component = computed(() =>
  props.to || props.href ? resolveComponent('NuxtLink') : props.tag
);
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
    :class="[
      'v-button',
      {
        'v-button--block': props.block,
        'v-button--disabled': props.disabled,
        'v-button--stacked': props.stacked,
        'v-button--loading': props.loading,
      },
      variantClasses,
      colorClasses,
      sizeClasses,
    ]"
    :style="[locationStyles, sizeStyles]"
    :disabled="props.disabled || undefined"
  >
    <!-- <span class="v-button__content" bd> -->
    <slot></slot>
    <!-- </span> -->
  </component>
</template>
