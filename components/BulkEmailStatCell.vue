<script setup lang="ts">
import type { ColorProps } from '@/modules/sui/runtime/composables/color';
import { useColor } from '@/modules/sui/runtime/composables/color';

defineOptions({
  name: 'ChartStat',
});

const props = withDefaults(
  defineProps<
    {
      label: string;
      value: number | string;
      hideDot?: boolean;
    } & ColorProps
  >(),
  {
    color: null,
  }
);

const { colorClasses } = useColor(props);
</script>

<template>
  <div
    :class="colorClasses"
    class="relative h-16 rounded-lg border px-5 py-2"
  >
    <span
      v-if="!hideDot"
      class="chart-stat__badge absolute -left-1.5 top-4 h-2.5 w-2.5 rounded-full"
    />
    <div class="text-xl font-bold text-[#101828]">
      {{ value }}
    </div>

    <v-text
      class="truncate capitalize"
      variant="body-2"
    >
      {{ label }}
    </v-text>
  </div>
</template>

<style>
.chart-stat__badge {
  background-color: var(--chart-stat-color);
}

.chart-stat--color-primary {
  border-color: theme('colors.primary.600');
  --chart-stat-color: theme('colors.primary.600');
}

.chart-stat--color-success {
  border-color: theme('colors.green.600');
  --chart-stat-color: theme('colors.green.600');
}

.chart-stat--color-warn {
  border-color: theme('colors.yellow.500');
  --chart-stat-color: theme('colors.yellow.500');
}

.chart-stat--color-error {
  border-color: theme('colors.red.600');
  --chart-stat-color: theme('colors.red.600');
}

.chart-stat--color-info {
  border-color: theme('colors.blue.600');
  --chart-stat-color: theme('colors.blue.600');
}

.chart-stat--color-light {
  border-color: theme('colors.gray.300');
  --chart-stat-color: theme('colors.gray.300');
}
</style>
