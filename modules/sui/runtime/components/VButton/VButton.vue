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

const isActive = computed(() => {
  if (props.active !== undefined) {
    return props.active;
  }
});

const component = computed(() =>
  props.to || props.href ? resolveComponent('NuxtLink') : props.tag
);

const buttonClasses = computed(() => {
  if (props.unstyled) return '';
  return [
    'v-button',
    {
      'v-button--active': isActive.value,
      'v-button--icon': props.icon,
      'v-button--block': props.block,
      'v-button--disabled': props.disabled,
      'v-button--stacked': props.stacked,
      'v-button--loading': !!props.loading,
      'v-button--loading-with-text': isLoadingWithText.value,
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
const isLoadingWithText = computed(() => {
  return (!!props.loading && !!props.loadingText) || slots.loadingText;
});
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
    <!-- prepend -->
    <span
      v-if="!props.icon && (hasPrepend || isLoadingWithText)"
      key="prepend"
      class="v-button__prepend"
    >
      <VIcon
        v-if="props.prependIcon && !props.loading"
        :size="null"
        :name="props.prependIcon"
        class="v-button__prepend-icon"
      />

      <VProgressCircular
        v-if="isLoadingWithText"
        indeterminate
        size="sm"
        thickness="3"
      />
      <slot name="prepend" />
    </span>

    <!-- button content -->

    <span
      class="v-button__content"
      data-no-activator=""
    >
      <slot
        v-if="isLoadingWithText && props.loading && !props.icon"
        name="loadingText"
      >
        {{ props.loadingText }}
      </slot>

      <slot name="icon">
        <VIcon
          v-if="hasIcon && !props.loading"
          :name="props.icon as string"
          :size="null"
          class="v-button__icon"
        />
      </slot>

      <slot v-if="!isLoadingWithText && !props.icon">
        {{ props.text }}
      </slot>
    </span>

    <!-- append slot -->
    <span
      v-if="!props.icon && hasAppend"
      key="append"
      class="v-button__append"
    >
      <VIcon
        v-if="props.appendIcon"
        :size="null"
        :name="props.appendIcon"
        class="v-button__append-icon"
      />

      <slot name="append" />
    </span>

    <!-- loader -->
    <span
      v-if="!!props.loading && !isLoadingWithText"
      class="v-button__loader"
    >
      <VProgressCircular
        indeterminate
        size="sm"
        thickness="3"
      />
    </span>
  </component>
</template>
