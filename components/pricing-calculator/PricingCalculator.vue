<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean;
}>();

const emit = defineEmits(['update:modelValue', 'checkOut', 'subscribe']);

const dialog = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit('update:modelValue', value);
  },
});
</script>

<template>
  <v-dialog
    v-model="dialog"
    persistent
    class="max-w-5xl"
  >
    <div class="rounded-xl border border-gray-200 bg-white shadow">
      <v-toolbar
        class="border-b border-gray-200 px-6"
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
            lg: 8,
          }"
        >
          <pricing-calculator-controls />
        </v-cell>

        <v-cell
          class="border-l p-8 sm:h-full"
          :span-x="{
            base: 12,
            md: 6,
            lg: 4,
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
