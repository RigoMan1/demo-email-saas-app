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
    <div class="px-6 pb-10 pt-6">
      <slot />
    </div>

    <!-- footer -->
    <div
      v-if="$slots.footer"
      class="flex items-center justify-between border-t p-10"
    >
      <slot name="footer" />
    </div>
  </div>
</template>
