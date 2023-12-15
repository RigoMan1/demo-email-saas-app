<script setup lang="ts">
interface TableHeader {
  label: string;
  key: string;
  width: string;
}

defineProps({
  headers: {
    type: Array as PropType<TableHeader[]>,
    required: true,
  },
});
</script>

<template>
  <thead class="h-[25px] bg-gray-100">
    <tr>
      <th
        v-for="header in headers"
        :key="header.key"
        scope="col"
        class="px-3.5 text-left text-xs font-medium uppercase tracking-wider text-gray-600 first:rounded-l-full last:rounded-r-full last:text-right"
        :style="{ width: header.width }"
      >
        {{ header.label }}
      </th>
    </tr>
  </thead>
</template>
