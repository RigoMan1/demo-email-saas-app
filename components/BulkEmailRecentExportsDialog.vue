<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean;
}>();

const emit = defineEmits(['update:modelValue', 'newExport']);

const dialog = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit('update:modelValue', value);
  },
});

const tableHeaders = ['export type', 'created at', 'size', 'status'];

const recentExports = [
  {
    exportType: 'Everything',
    createdAt: '10/9/23 4:55 PM',
    size: 21098,
    status: 'exporting',
  },
  {
    exportType: 'Maximum Reach',
    createdAt: '10/8/23 8:02 AM',
    size: 15744,
    status: 'download',
  },
  {
    exportType: 'Maximum Deliverability',
    createdAt: '10/3/23 10:21 AM',
    size: 12203,
    status: 'download',
  },
  {
    exportType: 'Only Bad Emails',
    createdAt: '9/22/23 6:36 PM',
    size: 6553,
    status: 'expired',
  },
  {
    exportType: 'Maximum Deliverability',
    createdAt: '10/3/23 10:21 AM',
    size: 12203,
    status: 'expired',
  },
];
</script>

<template>
  <v-dialog
    v-model="dialog"
    class="max-w-[50.5rem]"
  >
    <div
      class="mx-auto w-full space-y-8 rounded-lg bg-white p-4 shadow-xl sm:space-y-4"
    >
      <!-- header -->
      <div class="flex flex-wrap items-center justify-between">
        <v-heading-2>Recent exports</v-heading-2>

        <div class="hidden sm:block">
          <v-button
            text="Cancel"
            color="light"
            variant="outlined"
            @click="dialog = false"
          />
          <v-button
            class="ml-4"
            text="New Export"
            @click="emit('newExport')"
          />
        </div>
      </div>
      <!-- main -->
      <div class="max-h-[15rem] overflow-y-auto sm:max-h-full">
        <table class="block min-w-full overflow-scroll">
          <thead class="bg-gray-100">
            <tr>
              <th
                v-for="header in tableHeaders"
                :key="header"
                scope="col"
                class="w-1/6 px-6 py-2 text-left text-xs font-medium uppercase tracking-wider text-gray-500 first:w-1/2 first:rounded-l-full last:rounded-r-full last:text-right"
              >
                {{ header }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200 bg-white">
            <tr
              v-for="(item, index) in recentExports"
              :key="index"
            >
              <td class="h-14 whitespace-nowrap px-6">
                <v-text
                  variant="subtitle-2"
                  tag="span"
                  >{{ item.exportType }}</v-text
                >
                <v-icon
                  name="i-heroicons-solid-information-circle"
                  class="ml-2 text-gray-400"
                />
              </td>

              <td class="h-14 whitespace-nowrap px-6">
                <v-text
                  variant="body-2"
                  tag="span"
                >
                  {{ item.createdAt }}
                </v-text>
              </td>
              <td class="h-14 whitespace-nowrap px-6">
                <v-text
                  variant="body-2"
                  tag="span"
                >
                  {{ item.size }}
                </v-text>
              </td>
              <td class="h-14 whitespace-nowrap px-6 text-right">
                <v-chip
                  v-if="item.status === 'expired'"
                  text="expired"
                  color="light"
                />
                <v-button
                  v-else
                  :loading="item.status === 'exporting'"
                  loading-text="Exporting..."
                  prepend-icon="i-heroicons-solid-arrow-down-tray"
                  text="Download"
                  variant="text"
                  size="sm"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- footer -->
      <div class="flex sm:hidden">
        <v-button
          text="Cancel"
          color="light"
          variant="outlined"
          block
          @click="dialog = false"
        />
        <v-button
          class="ml-4"
          text="New Export"
          block
          @click="emit('newExport')"
        />
      </div>
    </div>
  </v-dialog>
</template>

<style scoped>
.row {
  @apply flex items-center whitespace-nowrap px-6 py-4;
}
</style>
