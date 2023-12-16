<script setup lang="ts">
import { emailStatusColors } from '@/stores/useBulkEmailStore';
import { emailStatusValues } from '@/stores/useBulkEmailStore';
</script>

<template>
  <v-grid class="mt-6">
    <v-cell
      :span-x="{
        base: 4,
        md: 2,
      }"
    >
      <bulk-email-stat-cell
        value="0"
        label="Emails"
        color="light"
        class="text-center"
        hide-dot
      />
    </v-cell>

    <v-cell
      v-for="status in emailStatusValues"
      :key="status"
      :span-x="{
        base: 4,
        md: 2,
      }"
    >
      <bulk-email-stat-cell
        value="0%"
        :label="status"
        :color="emailStatusColors[status]"
      />
    </v-cell>

    <v-cell
      :span-x="{
        base: 4,
        md: 2,
      }"
    >
      <bulk-email-stat-cell
        value="0%"
        label="Duplicate"
        color="primary"
      />
    </v-cell>
  </v-grid>
</template>
