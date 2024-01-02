<script setup lang="ts">
import type { ExportType } from '@/stores/useBulkEmailStore';
const emit = defineEmits(['close', 'newExport']);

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

interface ExportsAbridged {
  exportType: ExportType;
  createdAt: string;
  size: number;
  status: 'exporting' | 'download' | 'expired';
}

const recentExports: ExportsAbridged[] = [
  {
    exportType: 'everything',
    createdAt: '10/9/23 4:55 PM',
    size: 21098,
    status: 'exporting',
  },
  {
    exportType: 'maximum-reach',
    createdAt: '10/8/23 8:02 AM',
    size: 15744,
    status: 'download',
  },
  {
    exportType: 'maximum-deliverability',
    createdAt: '10/3/23 10:21 AM',
    size: 12203,
    status: 'download',
  },
  {
    exportType: 'only-bad-emails',
    createdAt: '9/22/23 6:36 PM',
    size: 6553,
    status: 'expired',
  },
  {
    exportType: 'everything',
    createdAt: '10/3/23 10:21 AM',
    size: 12203,
    status: 'expired',
  },
];

const exportTypeLabels = {
  everything: 'Everything',
  'maximum-reach': 'Maximum Reach',
  'maximum-deliverability': 'Maximum Deliverability',
  'only-bad-emails': 'Only Bad Emails',
};
</script>

<template>
  <v-dialog width="808px">
    <div class="rounded-lg bg-white px-8 py-4 shadow-xl">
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
      <table-wrapper
        class="mt-6 max-h-[22rem]"
        :headers="tableHeaders"
      >
        <tbody class="divide-y divide-gray-200 bg-white">
          <tr
            v-for="(item, index) in recentExports"
            :key="index"
            class="h-14"
          >
            <td class="whitespace-nowrap">
              <v-heading-4 tag="span">
                {{ exportTypeLabels[item.exportType] }}
              </v-heading-4>
              <email-export-type-info-icon
                :export-type="item.exportType"
                class="ml-2"
              />
            </td>

            <td class="whitespace-nowrap">
              <v-text
                variant="body-2"
                tag="span"
                class="pl-3 font-medium"
              >
                {{ item.createdAt }}
              </v-text>
            </td>

            <td class="whitespace-nowrap pl-3">
              <v-text
                variant="body-2"
                tag="span"
              >
                {{ item.size }}
              </v-text>
            </td>

            <td class="whitespace-nowrap text-right">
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
      </table-wrapper>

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
