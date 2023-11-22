<script setup lang="ts">
defineProps({
  percentValues: {
    type: Array,
    required: true,
  },
});
</script>

<template>
  <div class="h-4 w-full overflow-hidden rounded-full bg-gray-200">
    <div class="flex h-4 rounded">
      <div class="h-full w-[40%] bg-green-400 transition-all" />
      <div class="h-full w-[15%] bg-yellow-400 transition-all" />
      <div class="h-full w-[15%] bg-red-400 transition-all" />
      <div class="h-full w-[15%] bg-[#7883E8] transition-all" />
      <div class="h-full w-[15%] bg-gray-400 transition-all" />
    </div>
  </div>
</template>
