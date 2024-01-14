<script setup lang="ts"></script>

<template>
  <settings-card title="Auto-Refill Credits">
    <template #header>
      <v-icon
        class="ml-2 text-primary-600"
        name="i-heroicons-solid-information-circle"
      />
    </template>
    <template #header-actions>
      <v-switch />
    </template>
    <v-grid>
      <v-cell span-x="6">
        <vee-text-field
          type="number"
          label="Automatically buy"
          name="auto-buy"
          placeholder="Enter amount of credits"
        />
      </v-cell>
      <v-cell span-x="6">
        <vee-text-field
          type="number"
          label="When credit balance drops below"
          name="auto-buy-threshold"
          placeholder="Enter amount of credits"
        />
      </v-cell>
    </v-grid>
  </settings-card>
</template>
