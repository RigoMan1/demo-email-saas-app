<script setup lang="ts">
defineProps<{
  title?: string;
}>();

const emit = defineEmits(['click:primary-action', 'click:secondary-action']);
</script>

<template>
  <div class="rounded-xl border border-gray-200 bg-white shadow">
    <!-- header -->
    <v-toolbar
      v-if="title"
      class="border-b border-gray-200 px-6"
      :title="title"
    >
      <template #append>
        <div class="space-x-2">
          <slot name="header-actions" />
        </div>
      </template>
    </v-toolbar>

    <!-- main -->

    <div class="p-6">
      <slot />
    </div>
  </div>
</template>
