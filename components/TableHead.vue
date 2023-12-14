<script setup lang="ts">
defineProps({
  headers: {
    type: Array as PropType<string[]>,
    required: true,
  },
});
</script>

<template>
  <thead class="h-[25px] bg-gray-100">
    <tr>
      <th
        v-for="header in headers"
        :key="header"
        scope="col"
        class="w-1/6 px-6 text-left text-xs font-medium uppercase tracking-wider text-gray-500 first:w-1/2 first:rounded-l-full last:rounded-r-full last:text-right"
      >
        {{ header }}
      </th>
    </tr>
  </thead>
</template>
