<script setup lang="ts">
import { emailStatusColors } from '@/stores/useBulkEmailStore';
import { emailStatusValues } from '@/stores/useBulkEmailStore';
</script>

<template>
  <v-grid class="mt-8">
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
      />
    </v-cell>

    <v-cell
      :span-x="{
        base: 4,
        md: 2,
      }"
    >
      <bulk-email-stat-cell
        value="0"
        label="Duplicate"
        color="primary"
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
  </v-grid>
</template>

<style></style>
