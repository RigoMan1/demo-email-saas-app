<script setup lang="ts">
defineProps({
  percentValues: {
    type: Array,
    required: true,
  },
});
</script>

<template>
  <div class="h-3 w-full overflow-hidden rounded-full bg-gray-200">
    <div class="flex h-full rounded">
      <div class="h-full w-[65%] bg-green-400 transition-all" />
      <div class="h-full w-[8%] bg-yellow-400 transition-all" />
      <div class="h-full w-[15%] bg-red-400 transition-all" />
      <div class="h-full w-[2%] bg-[#7883E8] transition-all" />
      <div class="h-full w-[10%] bg-gray-400 transition-all" />
    </div>
  </div>
</template>
