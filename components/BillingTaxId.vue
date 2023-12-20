<script setup lang="ts"></script>

<template>
  <settings-card title="Tax ID">
    <template #header>
      <v-icon
        class="ml-2 text-primary-600"
        name="i-heroicons-solid-information-circle"
      />
    </template>
    <v-grid>
      <v-cell span-x="6">
        <vee-text-field
          label="Type"
          name="tax-id-type"
          placeholder="Select a type"
        />
      </v-cell>
      <v-cell span-x="6">
        <vee-text-field
          label="Tax ID"
          name="tax-id"
          placeholder="Enter tax ID"
        />
      </v-cell>
    </v-grid>
  </settings-card>
</template>
