<script setup lang="ts">
import { useColor } from '@/modules/sui/runtime/composables/color';
import type { ColorProps } from '@/modules/sui/runtime/composables/color';

defineOptions({ name: 'VAlert' });

const props = withDefaults(
  defineProps<
    {
      text?: string;
      icon?: string;
    } & ColorProps
  >(),
  {
    text: undefined,
    icon: undefined,
    color: 'light',
  }
);

const { colorClasses } = useColor(props);
</script>

<template>
  <div
    :class="colorClasses"
    class="flex rounded p-3"
  >
    <v-icon
      v-if="icon"
      :name="icon"
      size="lg"
    />

    <v-text class="ml-2 !font-medium">
      <slot>
        {{ text }}
      </slot>
    </v-text>
  </div>
</template>

<style>
.v-alert--color-light {
  @apply bg-gray-100;
}

.v-alert--color-primary {
  @apply bg-[#E3D7FF] text-primary-600;
}
</style>
