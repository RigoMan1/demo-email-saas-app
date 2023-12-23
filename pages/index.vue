<script setup lang="ts">
import type { EmailListData } from '~/stores/useBulkEmailStore';
import { useBulkEmailStore } from '~/stores/useBulkEmailStore';

const { dialogs, openDialog, closeDialog } = useDialogManager({
  uploadList: false,
});

const { verifyEmails } = useBulkEmailStore();

const selectedList = ref<EmailListData[]>();

const isProcessing = computed(() => {
  if (!selectedList.value) return false;
  return selectedList.value[0].status === 'processing';
});

const isUploading = computed(() => {
  if (!selectedList.value) return false;
  return selectedList.value[0].status === 'uploading';
});

const IsUnverified = computed(() => {
  if (!selectedList.value) return false;
  return selectedList.value[0].status === 'unverified';
});

const showSkeleton = computed(() => {
  return isProcessing.value || isUploading.value || IsUnverified.value;
});
</script>

<template>
  <div
    class="relative h-full"
    :class="!selectedList ? 'bg-[#F4F6F9]' : 'bg-white'"
  >
    <bulk-email-nav-drawer v-model="selectedList" />

    <dialog-bulk-email-uploader
      v-model="dialogs.uploadList"
      @close="closeDialog('uploadList')"
    />

    <div class="container pt-12">
      <!-- ================================ EMPTY STATE ================================= -->
      <template v-if="!selectedList">
        <cta-card
          class="mt-4"
          title="Upload your email list to verify"
          button-text="Upload list"
          button-icon="i-heroicons-solid-arrow-up-tray"
          @click-button="openDialog('uploadList')"
        >
          You can upload a
          <span class="font-bold">CSV, XLS, XLSX, or TXT</span>
          file and let our cutting-edge email verification technology go to
          work.
        </cta-card>
      </template>

      <!-- ================================ TABLE ================================= -->
      <template v-else-if="selectedList[0].status === 'verified'">
        <bulk-email-table-header />

        <bulk-email-stats />

        <v-divider class="mb-6 mt-8 sm:mb-8 sm:mt-12" />

        <bulk-email-table :emails="selectedList[0].data" />
      </template>

      <template v-if="showSkeleton">
        <!-- =========== PROCESSING & UPLOADING ============================= -->
        <div
          v-if="isProcessing || isUploading"
          class="mb-8 flex items-center justify-between"
        >
          <v-progress-circular
            color="primary"
            model-value="50"
            scale="56"
            thickness="4"
          >
            <v-text
              class="font-bold text-primary-600"
              variant="subtitle-1"
            >
              50%
            </v-text>
          </v-progress-circular>
          <div class="ml-5">
            <div class="flex flex-1 items-center">
              <v-heading-2>List name</v-heading-2>
            </div>

            <v-text> 1,240 emails </v-text>
          </div>
          <div class="flex-1" />

          <v-progress-circular
            color="primary"
            indeterminate
            size="sm"
            class="mr-2"
          />

          <v-text v-if="isUploading"> Uploading... </v-text>

          <v-text v-if="isProcessing"> Processing... </v-text>
        </div>

        <template v-if="isProcessing">
          <bulk-email-stats />
        </template>

        <bulk-email-table-head-skeleton
          v-if="!isProcessing"
          :class="{
            'mt-20': IsUnverified,
          }"
        />

        <bulk-email-table-skeleton />

        <div
          v-if="selectedList && selectedList[0].status === 'unverified'"
          class="absolute left-0 top-0 h-full w-full"
        >
          <v-dialog
            :model-value="true"
            style="z-index: 1000"
            persistent
            contained
            width="695px"
            content-class="top-24"
            scroll-strategy="block"
          >
            <cta-card
              title="Verify your list to see the results."
              button-text="Verify List"
              button-icon="i-heroicons-solid-check-circle"
              @click-button="verifyEmails(selectedList[0].id)"
            >
              Click the button below and watch our state-of-the-art email
              verification engine verify all 2,504 emails in your list, “Cold
              email list.csv”
            </cta-card>
          </v-dialog>
        </div>
      </template>
    </div>
  </div>
</template>
