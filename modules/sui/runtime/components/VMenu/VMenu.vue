<script setup lang="ts">
// Components
import { VOverlay } from '../VOverlay/VOverlay';

// Composables
import { useProxiedModel } from '../../composables/proxiedModel';
import { useScopeId } from '../../composables/scopeId';
import { makeVMenuProps } from './props';

// Utilities
import {
  computed,
  inject,
  mergeProps,
  nextTick,
  provide,
  ref,
  shallowRef,
  watch,
} from 'vue';
import { VMenuSymbol } from './shared';
import {
  focusableChildren,
  focusChild,
  getNextElement,
  getUid,
} from '../../util';

defineOptions({ name: 'VMenu' });

const props = defineProps(makeVMenuProps());

const emit = defineEmits(['update:modelValue']);

const isActive = useProxiedModel(props, 'modelValue');

const { scopeId } = useScopeId();

const uid = getUid();
const id = computed(() => props.id || `v-menu-${uid}`);

const overlay = ref<VOverlay>();

const parent = inject(VMenuSymbol, null);
const openChildren = shallowRef(0);
provide(VMenuSymbol, {
  register() {
    ++openChildren.value;
  },
  unregister() {
    --openChildren.value;
  },
  closeParents() {
    setTimeout(() => {
      if (!openChildren.value) {
        isActive.value = false;
        parent?.closeParents();
      }
    }, 40);
  },
});

async function onFocusIn(e: FocusEvent) {
  const before = e.relatedTarget as HTMLElement | null;
  const after = e.target as HTMLElement | null;

  await nextTick();

  if (
    isActive.value &&
    before !== after &&
    overlay.value?.contentEl &&
    // We're the topmost menu
    overlay.value?.globalTop &&
    // It isn't the document or the menu body
    ![document, overlay.value.contentEl].includes(after!) &&
    // It isn't inside the menu body
    !overlay.value.contentEl.contains(after)
  ) {
    const focusable = focusableChildren(overlay.value.contentEl);
    focusable[0]?.focus();
  }
}

watch(isActive, (val) => {
  if (val) {
    parent?.register();
    document.addEventListener('focusin', onFocusIn, { once: true });
  } else {
    parent?.unregister();
    document.removeEventListener('focusin', onFocusIn);
  }
});

function onClickOutside() {
  parent?.closeParents();
}

function onKeydown(e: KeyboardEvent) {
  if (props.disabled) return;

  if (e.key === 'Tab') {
    const nextElement = getNextElement(
      focusableChildren(overlay.value?.contentEl as Element, false),
      e.shiftKey ? 'prev' : 'next',
      (el: HTMLElement) => el.tabIndex >= 0
    );
    if (!nextElement) {
      isActive.value = false;
      overlay.value?.activatorEl?.focus();
    }
  }
}

function onActivatorKeydown(e: KeyboardEvent) {
  if (props.disabled) return;

  const el = overlay.value?.contentEl;
  if (el && isActive.value) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusChild(el, 'next');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusChild(el, 'prev');
    }
  } else if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
    isActive.value = true;
    e.preventDefault();
    setTimeout(() => setTimeout(() => onActivatorKeydown(e)));
  }
}

const activatorProps = computed(() =>
  mergeProps(
    {
      'aria-haspopup': 'menu',
      'aria-expanded': String(isActive.value),
      'aria-owns': id.value,
      onKeydown: onActivatorKeydown,
    },
    props.activatorProps
  )
);
</script>

<template>
  <VOverlay
    class="v-menu"
    v-bind="{
      ...props,
      ...scopeId,
    }"
    absolute
    :activator-props="activatorProps"
    @click:outside="onClickOutside"
    @keydown="onKeydown"
  >
    <template #activator="{ isActive, props }">
      <slot
        name="activator"
        :is-active="isActive"
        :props="props"
      />
    </template>
    <template #default="{ isActive }">
      <slot
        name="menu"
        :is-active="isActive"
      />
    </template>
  </VOverlay>
</template>
