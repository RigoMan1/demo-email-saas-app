<script setup lang="ts">
import type { ExportType } from '@/stores/useBulkEmailStore';
import {
  exportTypesMap,
  isEmailAttribute,
  isEmailStatus,
} from '@/stores/useBulkEmailStore';

const props = defineProps<{
  exportType: ExportType;
}>();

const tooltipVisible = ref(false);
const exportTypeInfo = computed(() => exportTypesMap[props.exportType]);
</script>

<template>
  <span>
    <v-icon
      name="i-heroicons-solid-information-circle"
      class="text-gray-400/80"
      @mouseover="tooltipVisible = true"
      @mouseleave="tooltipVisible = false"
    />

    <v-tooltip
      activator="parent"
      location="top center"
    >
      <div class="v-tooltip__content">
        <v-heading-3 class="text-[#D7D5DE]" bd>
          {{ exportTypeInfo.label }}
        </v-heading-3>
        <v-text class="mt-2"> {{ exportTypeInfo.description }} </v-text>
        <div class="mt-5 flex flex-wrap gap-2">
          <template v-for="val in exportTypeInfo.includes">
            <v-chip
              v-if="isEmailStatus(val)"
              :key="val"
              :text="val"
              size="sm"
              :color="emailStatusColors[val]"
              class="v-chip--dark"
            />
            <v-chip
              v-if="isEmailAttribute(val)"
              :key="val"
              :text="val.toLowerCase().replace('-', '_')"
              color="light"
              class="v-chip--dark"
              size="sm"
            />
          </template>
        </div>
      </div>
    </v-tooltip>
  </span>
</template>

<style></style>
