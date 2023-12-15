<script setup lang="ts">
const emit = defineEmits(['close', 'newExport']);

// const tableHeaders = ['export type', 'created at', 'size', 'status'];
const tableHeaders = [
  {
    label: 'Export Type',
    key: 'exportType',
    width: '40%',
  },
  {
    label: 'Created At',
    key: 'createdAt',
    width: '40%',
  },
  {
    label: 'Size',
    key: 'size',
    width: '40%',
  },
  {
    label: 'Status',
    key: 'status',
    width: '0%',
  },
];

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
  <v-dialog class="max-w-[50.5rem]">
    <div
      class="mx-auto w-full space-y-8 rounded-lg bg-white px-8 py-4 shadow-xl sm:space-y-4"
    >
      <!-- header -->
      <div class="flex flex-wrap items-center justify-between">
        <v-heading-2>Recent exports</v-heading-2>

        <div class="hidden w-[300px] sm:flex">
          <v-button
            text="Cancel"
            color="light"
            variant="outlined"
            block
            @click="emit('close')"
          />
          <v-button
            class="ml-4"
            text="New Export"
            block
            @click="emit('newExport')"
          />
        </div>
      </div>
      <!-- main -->

      <table class="block h-full max-h-[20rem] min-w-full overflow-auto">
        <table-head :headers="tableHeaders" />

        <tbody class="divide-y divide-gray-200 bg-white">
          <tr
            v-for="(item, index) in recentExports"
            :key="index"
            class="h-14"
          >
            <td class="whitespace-nowrap px-3">
              <v-heading-4 tag="span">{{ item.exportType }}</v-heading-4>
              <v-icon
                name="i-heroicons-solid-information-circle"
                class="ml-2 text-gray-300"
              />
            </td>

            <td class="whitespace-nowrap px-3">
              <v-text
                variant="body-2"
                tag="span"
                class="font-medium"
              >
                {{ item.createdAt }}
              </v-text>
            </td>

            <td class="whitespace-nowrap px-3">
              <v-text
                variant="body-2"
                tag="span"
              >
                {{ item.size }}
              </v-text>
            </td>

            <td class="whitespace-nowrap px-3 text-right">
              <v-chip
                v-if="item.status === 'expired'"
                text="expired"
                color="light"
              />
              <v-button
                v-else
                :loading="item.status === 'exporting'"
                prepend-icon="i-heroicons-solid-arrow-down-tray"
                text="Download"
                variant="text"
              >
                <template
                  v-if="item.status === 'exporting'"
                  #loadingText
                >
                  <span class="text-gray-500">Exporting...</span>
                </template>
              </v-button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- footer -->
      <div class="flex sm:hidden">
        <v-button
          text="Cancel"
          color="light"
          variant="outlined"
          block
          @click="emit('close')"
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
td {
  /* border: 1px solid red; */
}
</style>
