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
  <div class="-mx-4 overflow-auto px-4 lg:px-5">
    <table class="min-w-full">
      <thead class="mb-1 h-[25px] scale-x-[1.025] bg-gray-100">
        <tr>
          <th
            v-for="header in headers"
            :key="header.key"
            scope="col"
            class="px-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600 first:rounded-l-full last:rounded-r-full last:text-right"
            :style="{ width: header.width }"
          >
            {{ header.label }}
          </th>
        </tr>
      </thead>

      <tr class="h-1" />

      <slot />
    </table>
  </div>
</template>
