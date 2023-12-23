<script setup lang="ts">
defineProps<{
  title?: string;
  closeable?: boolean;
  sticky?: boolean;
}>();

const emit = defineEmits(['close']);
</script>

<template>
  <div
    class="rounded-xl border border-gray-200 bg-white shadow"
    :class="{ 'overflow-auto': sticky }"
  >
    <!-- header -->
    <v-toolbar
      v-if="title"
      class="border-b border-gray-200 pl-8 pr-4"
      :class="{ 'simple-card--sticky': sticky }"
      :title="title"
    >
      <template #append>
        <div class="space-x-2">
          <slot name="header-actions">
            <v-button
              v-if="closeable"
              variant="text"
              size="xl"
              color="light"
              icon="i-heroicons-x-mark"
              @click="emit('close')"
            />
          </slot>
        </div>
      </template>
    </v-toolbar>

    <!-- main -->
    <div
      v-if="$slots.content"
      class="px-8 py-10"
    >
      <slot name="content" />
    </div>

    <slot />

    <!-- footer -->
    <div
      v-if="$slots.footer"
      class="flex items-center justify-between border-t p-10"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<style>
.simple-card--sticky {
  @apply sticky top-0 z-10 bg-white;
}
</style>
