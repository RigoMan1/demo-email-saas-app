<script setup lang="ts">
defineProps({
  userInitial: {
    type: String,
    required: true,
  },
  firstName: {
    type: String,
    required: true,
  },
  active: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <div class="flex w-full items-center py-2">
    <v-button
      scale="3rem"
      class="mx-3 !rounded-full"
      variant="tonal"
    >
      <v-avatar
        size="lg"
        variant="tonal"
      >
        {{ userInitial }}
      </v-avatar>
    </v-button>

    <div>
      <v-text
        variant="subtitle-2"
        class="!text-[#344054]"
      >
        {{ firstName }}
      </v-text>
      <v-text
        tag="div"
        variant="caption"
        class="text-[#9C99A4]"
      >
        Admin
      </v-text>
    </div>

    <div class="flex-1"></div>

    <span
      v-if="active"
      class="inline-flex h-5 w-14 items-center justify-center gap-1 rounded bg-violet-200 px-1.5 py-0.5 text-center text-xs font-semibold uppercase text-violet-500"
    >
      active
    </span>

    <slot />
  </div>
</template>
