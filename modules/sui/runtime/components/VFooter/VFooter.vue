<script lang="ts">
import { defineComponent } from "vue";
// Composables
import { makeLayoutItemProps, useLayoutItem } from "../../composables/layout";
import { useResizeObserver } from "../../composables/resizeObserver";
import { makeTagProps } from "../../composables/tag";

// Utilities
import { computed, shallowRef, toRef } from "vue";
import { convertToUnit, propsFactory } from "../../util";

const makeVFooterProps = propsFactory(
  {
    app: Boolean,
    height: {
      type: [Number, String],
      default: "auto",
    },
    ...makeLayoutItemProps(),
    ...makeTagProps({ tag: "footer" }),
  },
  "VFooter",
);

export default defineComponent({
  name: "VFooter",
  props: makeVFooterProps(),
  setup(props, { slots }) {
    const autoHeight = shallowRef(32);
    const { resizeRef } = useResizeObserver((entries) => {
      if (!entries.length) return;
      autoHeight.value = entries[0].target.clientHeight;
    });
    const height = computed(() =>
      props.height === "auto" ? autoHeight.value : parseInt(props.height, 10),
    );
    const { layoutItemStyles } = useLayoutItem({
      id: props.name,
      order: computed(() => parseInt(props.order, 10)),
      position: computed(() => "bottom"),
      layoutSize: height,
      elementSize: computed(() =>
        props.height === "auto" ? undefined : height.value,
      ),
      active: computed(() => props.app),
      absolute: toRef(props, "absolute"),
    });

    const convertedHeight = computed(() => {
      if (props.height === "auto") return undefined;
      return convertToUnit(height.value);
    });

    return {
      resizeRef,
      height,
      layoutItemStyles,
      slots,
      convertedHeight,
    };
  },
});
</script>

<template>
  <component
    :is="tag"
    ref="resizeRef"
    class="v-footer"
    :style="[app ? layoutItemStyles : { height: convertedHeight }]"
  >
    <slot />
  </component>
</template>