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
    width="1084px"
  >
    <div class="rounded-xl border border-gray-200 bg-white shadow overflow-auto">
      <v-toolbar
        class="border-b border-gray-200 pl-10 pr-4 sticky top-0 z-10 bg-white"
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
