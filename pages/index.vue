<script setup lang="ts">
import { useBulkEmailStore } from '~/stores/useBulkEmailStore';
import type { EmailListData } from '~/stores/useBulkEmailStore';
import { useDisplay } from '~/modules/sui/runtime/composables';

const { xlAndUp, smAndDown, lgAndDown } = useDisplay();
const drawer = xlAndUp;
const isTemporary = lgAndDown;

const drawerWidth = computed(() => {
  return smAndDown.value ? '100%' : 420;
});

const { dialogs, openDialog, closeDialog } = useDialogManager({
  uploadList: false,
});

const { state, verifyEmails } = useBulkEmailStore();

const selectedList = ref<EmailListData[]>();

watch(selectedList, (newVal) => {
  if (!isTemporary.value) return;
  if (newVal) drawer.value = false;
});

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
  <v-button
    style="z-index: 10"
    class="!fixed left-0 top-1/2 -translate-y-1/2 !rounded-l-none !pl-2 !pr-3"
    @click="drawer = !drawer"
  >
    <v-icon
      name="i-heroicons-bars-2"
      color="light"
    />
  </v-button>

  <div class="relative h-full">
    <VNavigationDrawer
      v-model="drawer"
      :temporary="isTemporary"
      :width="drawerWidth"
      class="bg-[#2D2B32]"
    >
      <div class="flex h-full flex-col text-[#9C99A4]">
        <!-- header -->
        <div class="flex items-center justify-between p-6">
          <div>
            <v-heading-3 class="text-white">Bulk Checker</v-heading-3>
            <v-text>
              {{ state.uploadedLists.length }}
              lists
            </v-text>
          </div>

          <v-button
            prepend-icon="i-heroicons-plus"
            text="New List"
            @click="
              openDialog('uploadList');
              drawer = false;
            "
          />
        </div>

        <v-divider class="-mx-8 !border-[#39363F]" />
        <!-- main -->
        <v-list
          v-model:selected="selectedList"
          mandatory
        >
          <v-list-item
            v-for="list in state.uploadedLists"
            :key="list.name"
            class="px-4 py-3 font-medium"
            active-class="bg-[#252329]"
            :value="list"
          >
            <div class="flex">
              <v-avatar color="dark" />
              <div class="ml-3 flex-1">
                <v-text
                  class="text-white"
                  variant="subtitle-1"
                >
                  {{ list.name }}
                </v-text>
                <v-text>0 MB</v-text>
              </div>

              <div
                v-if="list.status === 'verified'"
                class="w-32"
              >
                <v-text>93% Deliverable</v-text>
                <v-progress-linear
                  class="!relative !bottom-0 inline-flex"
                  model-value="50"
                  color="primary"
                  rounded
                />
              </div>

              <v-button
                v-if="list.status === 'unverified'"
                text="Verify"
                prepend-icon="i-heroicons-check"
                color="success"
                @click="verifyEmails(list.id)"
              />

              <div
                v-if="
                  list.status === 'processing' || list.status === 'uploading'
                "
                class="flex items-center space-x-2"
              >
                <v-progress-circular
                  color="dark"
                  indeterminate
                  size="sm"
                />
                <v-text v-if="list.status === 'processing'">
                  Processing...
                </v-text>
                <v-text v-if="list.status === 'uploading'">
                  Uploading...
                </v-text>
              </div>
            </div>
          </v-list-item>
        </v-list>
      </div>
    </VNavigationDrawer>

    <dialog-bulk-email-uploader
      v-model="dialogs.uploadList"
      @close="closeDialog('uploadList')"
    />

    <div class="container pt-8">
      <template v-if="showSkeleton">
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
          <bulk-email-stat-grid />

          <bulk-email-stat-bar
            class="mt-8"
            :percent-values="[25, 25, 20, 20, 10]"
          />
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
          >
            <div
              class="mx-auto max-w-[43.5rem] rounded-lg bg-white p-14 shadow-md"
            >
              <v-heading-1>Verify your list to see the results. </v-heading-1>
              <v-text class="mt-6">
                Click the button below and watch our state-of-the-art email
                verification engine verify all 2,504 emails in your list, “Cold
                email list.csv”
              </v-text>
              <v-button
                class="mt-7"
                prepend-icon="i-heroicons-solid-check-circle"
                text="Verify List"
                @click="verifyEmails(selectedList[0].id)"
              />
            </div>
          </v-dialog>
        </div>
      </template>
      <template v-if="!selectedList">
        <div class="mx-auto max-w-[43.5rem] rounded-lg bg-white p-14 shadow-md">
          <v-heading-1>Upload your email list to verify</v-heading-1>
          <v-text class="mt-6">
            You can upload a
            <span class="font-bold">CSV, XLS, XLSX, or TXT</span>
            file and let our cutting-edge email verification technology go to
            work.
          </v-text>
          <v-button
            class="mt-7"
            prepend-icon="i-heroicons-arrow-up-tray"
            text="Upload list"
            @click="openDialog('uploadList')"
          />
        </div>
      </template>
      <template v-else-if="selectedList[0].status === 'verified'">
        <bulk-email-table-header />

        <bulk-email-table :emails="selectedList[0].data" />
      </template>
    </div>
  </div>
</template>
