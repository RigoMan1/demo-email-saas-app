<script lang="ts">
import { computed, toRef, ref, shallowRef, watchEffect } from 'vue';
import type { SlotsType } from 'vue';

// Composables
import { useProxiedModel } from '../../composables/proxiedModel';
import { useSsrBoot } from '../../composables/ssrBoot';
import { useLayoutItem } from '../../composables/layout';
import { useScroll } from '../../composables/scroll';
import { useToggleScope } from '../../composables/toggleScope';
import { makeVAppBarProps } from './props';
import VToolbar from '../VToolbar/VToolbar.vue';

// Types

export default {
  name: 'VAppBar',

  props: makeVAppBarProps(),

  emits: ['update:modelValue'],

  slots: Object as SlotsType<{
    default: { scrollTriggered: boolean };
  }>,

  setup(props) {
    const vToolbarRef = ref<typeof VToolbar>();
    const isActive = useProxiedModel(props, 'modelValue');
    const scrollBehavior = computed(() => {
      const behavior = new Set(props.scrollBehavior?.split(' ') ?? []);
      return {
        hide: behavior.has('hide'),
        inverted: behavior.has('inverted'),
        fadeImage: behavior.has('fade-image'),
        custom: behavior.has('custom'),
      };
    });

    const canScroll = computed(() => {
      const behavior = scrollBehavior.value;
      return (
        behavior.hide ||
        behavior.inverted ||
        behavior.fadeImage ||
        behavior.custom ||
        !isActive.value
      );
    });

    const { currentScroll, scrollThreshold, isScrollingUp, scrollRatio } =
      useScroll(props, {
        canScroll,
      });

    const opacity = computed(() =>
      scrollBehavior.value.fadeImage
        ? scrollBehavior.value.inverted
          ? 1 - scrollRatio.value
          : scrollRatio.value
        : undefined
    );

    const heightCalculated = computed(() => {
      if (scrollBehavior.value.hide && scrollBehavior.value.inverted) return 0;

      const height = vToolbarRef.value?.contentHeight ?? 0;

      return height || props.height + 'px';
    });

    const scrollTriggered = ref(false);
    useToggleScope(
      computed(() => !!props.scrollBehavior),
      () => {
        watchEffect(() => {
          if (scrollBehavior.value.custom) {
            scrollTriggered.value = currentScroll.value > scrollThreshold.value;
          }

          if (scrollBehavior.value.hide) {
            if (scrollBehavior.value.inverted) {
              isActive.value = currentScroll.value > scrollThreshold.value;
            } else {
              isActive.value =
                isScrollingUp.value ||
                currentScroll.value < scrollThreshold.value;
            }
          } else {
            isActive.value = true;
          }
        });
      }
    );

    const { ssrBootStyles } = useSsrBoot();
    const { layoutItemStyles } = useLayoutItem({
      id: props.name,
      order: computed(() =>
        typeof props.order === 'string' ? parseInt(props.order) : props.order
      ),
      position: toRef(props, 'location'),
      layoutSize: heightCalculated,
      elementSize: shallowRef(undefined),
      active: isActive,
      absolute: toRef(props, 'absolute'),
    });

    return {
      vToolbarRef,
      isActive,
      heightCalculated,
      ssrBootStyles,
      layoutItemStyles,
      opacity,
      scrollTriggered,
    };
  },
};
</script>

<template>
  <v-toolbar
    ref="vToolbarRef"
    :image="image"
    :height="height"
    v-bind="$attrs"
    class="v-app-bar"
    :style="[
      {
        ...layoutItemStyles,
        '--v-toolbar-image-opacity': opacity,
        height: heightCalculated,
        ...ssrBootStyles,
      },
    ]"
    :scroll-behavior="scrollBehavior"
    :model-value="isActive"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <slot :scroll-triggered="scrollTriggered" />
  </v-toolbar>
</template>
