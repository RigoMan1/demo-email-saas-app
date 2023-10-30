<script setup lang="ts">
defineProps({
  light: {
    type: Boolean,
    default: false,
  },
  purple: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <div>
    <nuxt-link
      to="/"
      class="flex items-center space-x-2"
    >
      <nuxt-img
        class="mb-1 w-[32px]"
        :src="purple ? '/images/logo-purple.png' : '/images/logo.png'"
        alt="ListCleanser Logo"
        sizes="32px"
      />
      <div
        class="text-2xl font-semibold text-[#101828]"
        :class="{ 'text-white': light }"
      >
        ListCleanser
      </div>
    </nuxt-link>
  </div>
</template>
