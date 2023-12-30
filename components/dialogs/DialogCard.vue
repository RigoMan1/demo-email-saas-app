<script setup lang="ts">
defineProps<{
  title?: string;
}>();

const emit = defineEmits(['click:secondary-action', 'click:primary-action']);

const dialog = defineModel<boolean>();
</script>

<template>
  <v-dialog
    v-model="dialog"
    persistent
    width="464px"
  >
    <div class="mx-auto w-full divide-y rounded-lg bg-white shadow-xl">
      <!-- header -->
      <div class="flex items-center justify-between px-8 py-4">
        <v-heading-2>{{ title }}</v-heading-2>
        <v-button
          icon="i-heroicons-x-mark"
          color="light"
          variant="text"
          size="xl"
          @click="dialog = false"
        />
      </div>

      <!-- content -->
      <div class="px-8 py-6">
        <slot name="content" />
      </div>

      <!-- footer -->
      <div class="flex space-x-3 p-6">
        <slot name="footer" />
      </div>
    </div>
  </v-dialog>
</template>
