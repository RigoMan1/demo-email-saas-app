<script setup lang="ts">
defineProps<{
  title: string;
  hideFooter?: boolean;
}>();

const emit = defineEmits(['click:primary-action', 'click:secondary-action']);
</script>

<template>
  <div class="rounded-xl border border-gray-200 bg-white shadow">
    <!-- header -->
    <div class="border-b border-gray-200 px-6 py-4">
      <slot name="header">
        <v-heading-3>{{ title }}</v-heading-3>
      </slot>
    </div>

    <!-- main -->

    <div class="p-6">
      <slot />
    </div>

    <!-- footer -->
    <div
      v-if="!hideFooter"
      class="flex justify-end space-x-3 border-t border-gray-200 px-6 py-4"
    >
      <slot name="footer">
        <v-button
          variant="outlined"
          color="light"
          @click.prevent="emit('click:secondary-action')"
        >
          Cancel
        </v-button>

        <v-button @click.prevent="emit('click:primary-action')">
          Save Changes
        </v-button>
      </slot>
    </div>
  </div>
</template>

<style></style>
