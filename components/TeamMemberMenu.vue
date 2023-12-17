<script setup lang="ts">
defineProps<{
  isPending?: boolean;
  disabled?: boolean;
}>();

const emit = defineEmits(['set-admin', 'remove']);
</script>

<template>
  <v-menu
    location="bottom end"
    offset="8"
  >
    <template #activator="{ props }">
      <v-button
        v-bind="props"
        variant="tonal"
        color="light"
        icon="i-heroicons-solid-ellipsis-vertical"
        size="xs"
        :disabled="disabled"
      />
    </template>
    <div>
      <template v-if="isPending">
        <v-list-item
          class="px-4 py-3 font-medium text-[#344054]"
          @click="emit('remove')"
        >
          <v-icon
            class="text-[#9EA7B7]"
            name="i-heroicons-solid-trash"
          />
          <span class="ml-4">Revoke</span>
        </v-list-item>
      </template>
      <template v-else>
        <v-list-item
          class="px-4 py-3 font-medium text-[#344054]"
          @click="emit('set-admin')"
        >
          <v-icon
            class="text-[#9EA7B7]"
            name="i-heroicons-solid-building-library"
          />
          <span class="ml-4">Set Admin</span>
        </v-list-item>

        <v-list-item
          class="px-4 py-3 font-medium text-[#344054]"
          @click="emit('remove')"
        >
          <v-icon
            class="text-[#9EA7B7]"
            name="i-heroicons-solid-trash"
          />
          <span class="ml-4">Remove</span>
        </v-list-item>
      </template>
    </div>
  </v-menu>
</template>
