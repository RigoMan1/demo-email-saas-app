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
  size: {
    type: String as PropType<'base' | 'lg'>,
    default: 'base',
  },
});

const sizeClasses = {
  base: 'app-logo--size-base',
  lg: 'app-logo--size-lg',
};
</script>

<template>
  <div>
    <nuxt-link
      to="/"
      class="flex items-center space-x-2"
    >
      <nuxt-img
        class="mb-1"
        :class="[{ 'w-7': size === 'base' }, { 'w-8': size === 'lg' }]"
        :src="purple ? '/images/logo-purple.png' : '/images/logo.png'"
        alt="ListCleanser Logo"
      />

      <div
        class="logo-text text-[#101828]"
        :class="[{ 'text-[#E7E4EE]': light }, sizeClasses[size]]"
      >
        ListCleanser
      </div>
    </nuxt-link>
  </div>
</template>

<style>
.app-logo--size-base {
  @apply text-xl font-medium;
}

.app-logo--size-lg {
  @apply text-2xl font-semibold;
}
</style>
