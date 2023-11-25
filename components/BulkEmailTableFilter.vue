<script setup lang="ts">
import { emailStatusValues } from '@/stores/useBulkEmailStore';

defineProps<{
  modelValue: string;
}>();

const emit = defineEmits(['update:modelValue']);

const filters = ['all', ...emailStatusValues];

const activeFilterArr = ref<string[]>(['all']);

const activeFilter = computed({
  get() {
    return Array.isArray(activeFilterArr.value)
      ? activeFilterArr.value[0]
      : activeFilterArr.value;
  },
  set(value) {
    const val = Array.isArray(value) ? value : [value];
    activeFilterArr.value = val;
  },
});

watch(activeFilterArr, (value) => {
  emit('update:modelValue', value[0]);
});
</script>

<template>
  <div>
    <v-item-group
      v-model="activeFilter"
      class="hidden space-x-2 sm:block"
    >
      <v-item
        v-for="filter in filters"
        :key="filter"
        v-slot="{ isSelected, select }"
        :value="filter"
      >
        <v-button
          :text="filter"
          color="light"
          size="xs"
          variant="text"
          :active="isSelected"
          @click="select"
        />
      </v-item>
    </v-item-group>

    <v-button
      id="filterByMenu"
      class="sm:!hidden"
      color="light"
      variant="text"
      :text="activeFilter"
      append-icon="i-heroicons-solid-chevron-down"
      :ripple="false"
      size="xs"
    />

    <v-menu
      class="sm:!hidden"
      activator="#filterByMenu"
      location="bottom"
      scroll-strategy="close"
    >
      <v-list v-model:selected="activeFilterArr">
        <v-list-item
          v-for="filter in filters"
          :key="filter"
          class="p-3 capitalize"
          :value="filter"
          active-class="bg-gray-200"
        >
          {{ filter }}
        </v-list-item>
      </v-list>
    </v-menu>
  </div>
</template>
