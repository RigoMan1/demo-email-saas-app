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
    class="relative rounded-lg border p-4"
  >
    <span class="chart-stat__badge absolute -left-1.5 h-3 w-3 rounded-full" />
    <v-heading-2>
      {{ value }}
    </v-heading-2>

    <v-text class="mt-2 truncate">{{ label }}</v-text>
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
  border-color: theme('colors.yellow.600');
  --chart-stat-color: theme('colors.yellow.600');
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
