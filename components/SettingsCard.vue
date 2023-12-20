<script setup lang="ts">
defineProps<{
  title: string;
  hideFooter?: boolean;
  loading?: boolean;
}>();

const emit = defineEmits(['click:primary-action', 'click:secondary-action']);
</script>

<template>
  <div class="rounded-xl border border-gray-200 bg-white shadow">
    <!-- header -->
    <v-toolbar
      class="border-b border-gray-200 px-6"
      :title="title"
    >
      <template #default>
        <slot name="header" />
      </template>
      <template #append>
        <div class="space-x-2">
          <slot name="header-actions" />
        </div>
      </template>
    </v-toolbar>

    <!-- main -->

    <div
      v-if="$slots.default"
      class="relative p-6"
    >
      <slot />
    </div>

    <slot name="content-no-padding" />

    <!-- footer -->
    <div
      v-if="!hideFooter"
      class="flex justify-end space-x-3 border-t border-gray-200 px-6 py-4"
    >
      <slot name="footer">
        <v-button
          variant="outlined"
          size="sm"
          color="light"
          @click.prevent="emit('click:secondary-action')"
        >
          Cancel
        </v-button>

        <v-button
          size="sm"
          :loading="loading"
          @click.prevent="emit('click:primary-action')"
        >
          Save Changes
        </v-button>
      </slot>
    </div>
  </div>
</template>
