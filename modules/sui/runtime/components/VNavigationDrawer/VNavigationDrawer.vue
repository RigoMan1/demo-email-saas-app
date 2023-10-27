<script lang="ts">
// Composables
import { useRouter } from 'nuxt/app';
import { useSticky } from './sticky';
import { useTouch } from './touch';
import { useLayoutItem } from '../../composables/layout';
import { useProxiedModel } from '../../composables/proxiedModel';
import { useScopeId } from '../../composables/scopeId';
import { useSsrBoot } from '../../composables/ssrBoot';
import { makeVNavigationDrawerProps } from './props';

// Utilities
import {
  computed,
  nextTick,
  onBeforeMount,
  ref,
  shallowRef,
  toRef,
  watch,
  defineComponent,
} from 'vue';
import { toPhysical } from '../../util';

export type VNavigationDrawerImageSlot = {
  image: string | undefined;
};

export type VNavigationDrawerSlots = {
  default: never;
  prepend: never;
  append: never;
  image: VNavigationDrawerImageSlot;
};

export default defineComponent({
  name: 'VNavigationDrawer',

  props: makeVNavigationDrawerProps(),

  emits: {
    'update:modelValue': (val = true) => val,
    'update:rail': (val = true) => val,
  },
  setup(props, { emit, slots }) {
    const isActive = useProxiedModel(props, 'modelValue', null, (v) => !!v);
    const { ssrBootStyles } = useSsrBoot();
    const { scopeId } = useScopeId();
    const router = useRouter();

    const rootEl = ref<HTMLElement>();
    const isHovering = shallowRef(false);

    const width = computed(() => {
      return props.rail && props.expandOnHover && isHovering.value
        ? Number(props.width)
        : Number(props.rail ? props.railWidth : props.width);
    });
    const location = computed(() => {
      return toPhysical(props.location, false) as 'left' | 'right' | 'bottom';
    });
    const isTemporary = computed(() => !props.permanent && props.temporary);
    const isSticky = computed(
      () => props.sticky && !isTemporary.value && location.value !== 'bottom'
    );

    if (props.expandOnHover && props.rail != null) {
      watch(isHovering, (val) => {
        emit('update:rail', val);
      });
    }

    if (!props.disableResizeWatcher) {
      watch(
        isTemporary,
        (val) => !props.permanent && nextTick(() => (isActive.value = !val))
      );
    }

    if (!props.disableRouteWatcher && router) {
      watch(
        router.currentRoute,
        () => isTemporary.value && (isActive.value = false)
      );
    }

    watch(
      () => props.permanent,
      (val) => {
        if (val) isActive.value = true;
      }
    );

    onBeforeMount(() => {
      if (props.modelValue != null || isTemporary.value) return;

      isActive.value = props.permanent;
    });

    const { isDragging, dragProgress, dragStyles } = useTouch({
      isActive,
      isTemporary,
      width,
      touchless: toRef(props, 'touchless'),
      position: location,
    });

    const layoutSize = computed(() => {
      const size = isTemporary.value
        ? 0
        : props.rail && props.expandOnHover
        ? Number(props.railWidth)
        : width.value;

      return isDragging.value ? size * dragProgress.value : size;
    });

    const { layoutItemStyles, layoutItemScrimStyles } = useLayoutItem({
      id: props.name,
      order: computed(() => parseInt(props.order, 10)),
      position: location,
      layoutSize,
      elementSize: width,
      active: computed(() => isActive.value || isDragging.value),
      disableTransitions: computed(() => isDragging.value),
      absolute: computed(
        () =>
          props.absolute ||
          (isSticky.value && typeof isStuck.value !== 'string')
      ),
    });

    const { isStuck, stickyStyles } = useSticky({
      rootEl,
      isSticky,
      layoutItemStyles,
    });

    const scrimStyles = computed(() => ({
      ...(isDragging.value
        ? {
            opacity: dragProgress.value * 0.2,
            transition: 'none',
          }
        : undefined),
      ...layoutItemScrimStyles.value,
    }));

    function onMouseenter() {
      isHovering.value = true;
    }
    function onMouseleave() {
      isHovering.value = false;
    }

    const hasImage = slots.image || props.image;

    return {
      isHovering,
      isTemporary,
      isSticky,
      isActive,
      layoutItemStyles,
      stickyStyles,
      hasImage,
      onMouseenter,
      onMouseleave,
      ssrBootStyles,
      dragStyles,
      isDragging,
      scrimStyles,
      scopeId,
    };
  },
});
</script>

<template>
  <component
    :is="tag"
    :scope-id="scopeId"
    :style="[layoutItemStyles, dragStyles, ssrBootStyles, stickyStyles]"
    :class="[
      'v-navigation-drawer',
      `v-navigation-drawer--${location}`,
      {
        'v-navigation-drawer--expand-on-hover': expandOnHover,
        'v-navigation-drawer--is-hovering': isHovering,
        'v-navigation-drawer--rail': rail,
        'v-navigation-drawer--temporary': isTemporary,
        'v-navigation-drawer--active': isActive,
        'v-navigation-drawer--sticky': isSticky,
      },
    ]"
    v-bind="$attrs"
    @mouseenter="onMouseenter"
    @mouseleave="onMouseleave"
  >
    <div
      v-if="hasImage"
      key="image"
      class="v-navigation-drawer__img"
    >
      <slot
        name="image"
        :image="image"
      >
        <img
          :src="image"
          alt=""
        />
      </slot>
    </div>

    <div class="v-navigation-drawer__prepend">
      <slot name="prepend" />
    </div>

    <div class="v-navigation-drawer__content">
      <slot />
    </div>

    <div class="v-navigation-drawer__append">
      <slot name="append" />
    </div>
  </component>

  <Transition name="fade-transition">
    <div
      v-if="isTemporary && (isDragging || isActive) && !!scrim"
      class="v-navigation-drawer__scrim"
      :style="scrimStyles"
      :scopeId="scopeId"
      @click="isActive = false"
    ></div>
  </Transition>
</template>
