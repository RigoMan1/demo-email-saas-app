<script setup lang="ts">
import { camelize } from 'vue';
import type { PropType } from 'vue';

interface HTMLExpandElement extends HTMLElement {
  _parent?: (Node & ParentNode & HTMLElement) | null;
  _initialStyle?: {
    transition: string;
    overflow: string;
    height?: string | null;
    width?: string | null;
  };
}

defineOptions({ name: 'VExpandTransition', inheritAttrs: true });

const props = defineProps({
  mode: {
    type: String as PropType<'in-out' | 'out-in' | 'default'>,
    default: 'in-out',
  },
  disabled: Boolean,
});

const expandedParentClass = '';
const x = false;
const sizeProperty = x ? 'width' : ('height' as 'width' | 'height');
const offsetProperty = camelize(`offset-${sizeProperty}`) as
  | 'offsetHeight'
  | 'offsetWidth';

function onAfterLeave(el: HTMLExpandElement) {
  if (expandedParentClass && el._parent) {
    el._parent.classList.remove(expandedParentClass);
  }
  resetStyles(el);
}

function resetStyles(el: HTMLExpandElement) {
  const size = el._initialStyle![sizeProperty];
  el.style.overflow = el._initialStyle!.overflow;
  if (size != null) el.style[sizeProperty] = size;
  delete el._initialStyle;
}

const animFuncs = {
  onBeforeEnter(el: HTMLExpandElement) {
    el._parent = el.parentNode as (Node & ParentNode & HTMLElement) | null;
    el._initialStyle = {
      transition: el.style.transition,
      overflow: el.style.overflow,
      [sizeProperty]: el.style[sizeProperty],
    };
  },

  onEnter(el: HTMLExpandElement) {
    const initialStyle = el._initialStyle!;

    el.style.setProperty('transition', 'none', 'important');
    // Hide overflow to account for collapsed margins in the calculated height
    el.style.overflow = 'hidden';
    const offset = `${el[offsetProperty]}px`;

    el.style[sizeProperty] = '0';

    void el.offsetHeight; // force reflow

    el.style.transition = initialStyle.transition;

    if (expandedParentClass && el._parent) {
      el._parent.classList.add(expandedParentClass);
    }

    requestAnimationFrame(() => {
      el.style[sizeProperty] = offset;
    });
  },

  onAfterEnter: resetStyles,
  onEnterCancelled: resetStyles,

  onLeave(el: HTMLExpandElement) {
    el._initialStyle = {
      transition: '',
      overflow: el.style.overflow,
      [sizeProperty]: el.style[sizeProperty],
    };

    el.style.overflow = 'hidden';
    el.style[sizeProperty] = `${el[offsetProperty]}px`;
    void el.offsetHeight; // force reflow

    requestAnimationFrame(() => (el.style[sizeProperty] = '0'));
  },

  onAfterLeave,
  onLeaveCancelled: onAfterLeave,
};
</script>

<template>
  <Transition
    name="expand-transition"
    mode="in-out"
    :disabled="props.disabled"
    @before-enter="animFuncs.onBeforeEnter"
    @enter="animFuncs.onEnter"
    @after-enter="animFuncs.onAfterEnter"
    @enter-cancelled="animFuncs.onEnterCancelled"
    @leave="animFuncs.onLeave"
    @after-leave="animFuncs.onAfterLeave"
    @leave-cancelled="animFuncs.onLeaveCancelled"
  >
    <slot />
  </Transition>
</template>
