<script setup lang="ts">
const emit = defineEmits(['checkOut', 'subscribe']);

const dialog = defineModel<boolean>();
</script>

<template>
  <v-dialog
    v-model="dialog"
    persistent
    width="1084px"
  >
    <div
      class="overflow-auto rounded-xl border border-gray-200 bg-white shadow"
    >
      <v-toolbar
        class="sticky top-0 z-10 border-b border-gray-200 bg-white pl-10 pr-4"
        title="Buy Credits"
      >
        <template #append>
          <v-button
            variant="text"
            color="light"
            icon="i-heroicons-x-mark"
            size="xl"
            @click="dialog = false"
          />
        </template>
      </v-toolbar>

      <v-grid no-gutters>
        <v-cell
          :span-x="{
            base: 12,
            md: 6,
            lg: 7,
          }"
        >
          <pricing-calculator-controls />
        </v-cell>

        <v-cell
          class="border-l sm:h-full"
          :span-x="{
            base: 12,
            md: 6,
            lg: 5,
          }"
        >
          <pricing-calculator-results
            @check-out="emit('checkOut')"
            @subscribe="emit('subscribe')"
          />
        </v-cell>
      </v-grid>
    </div>
  </v-dialog>
</template>
