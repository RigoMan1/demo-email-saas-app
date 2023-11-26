<script setup lang="ts">
import useBulkEmailStore from '~/stores/useBulkEmailStore';
import type { EmailListData } from '~/stores/useBulkEmailStore';
import { useDisplay } from '~/modules/sui/runtime/composables';
import { string, object } from 'yup';

const breakpoints = useDisplay();
const drawer = breakpoints.xlAndUp;

const drawerWidth = computed(() => {
  return breakpoints.smAndDown.value ? '100%' : 420;
});

const { dialogs, openDialog, closeDialog } = useDialogManager({
  uploadList: false,
  deleteListConfirm: false,
  deleteListSuccess: false,
  editListName: false,
  export: false,
  recentExports: false,
});

const { state, verifyEmails } = useBulkEmailStore();

const selectedList = ref<EmailListData[]>();

watch(selectedList, (newVal) => {
  if (newVal) drawer.value = false;
});

const listNameSchema = object({
  name: string().required(),
});

const showSkeleton = computed(() => {
  if (!selectedList.value) return false;
  return (
    selectedList.value[0].status === 'uploading' ||
    selectedList.value[0].status === 'processing' ||
    selectedList.value[0].status === 'unverified'
  );
});
</script>

<template>
  <v-button
    style="z-index: 2500"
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
      :width="drawerWidth"
      style="z-index: 3000"
      :temporary="breakpoints.lgAndDown.value"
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

    <vee-form
      v-slot="{ values, handleSubmit }"
      :validation-schema="listNameSchema"
    >
      <dialog-alert
        v-model="dialogs.deleteListConfirm"
        :loading="false"
        :disabled="false"
        icon="i-heroicons-exclamation-circle"
        icon-color="error"
        title="Delete list"
        text="Are you sure you want to delete this list?"
        secondary-action-text="Cancel"
        primary-action-text="Confirm"
        primary-action-color="error"
        @click:primary-action="openDialog('deleteListSuccess')"
        @click:secondary-action="closeDialog('deleteListConfirm')"
      >
        <vee-text-field
          name="name"
          class="text-left"
        >
          <template #label>
            Type
            <span class="font-bold">{Team Name}</span>
            to confirm
          </template>
        </vee-text-field>
      </dialog-alert>
    </vee-form>

    <dialog-alert
      v-model="dialogs.deleteListSuccess"
      icon="i-heroicons-check-circle"
      title="Your list was deleted."
      primary-action-text="Done"
      @click:primary-action="closeDialog('deleteListSuccess')"
    />

    <vee-form v-slot="{ values, handleSubmit }">
      <dialog-card
        v-model="dialogs.editListName"
        icon="i-heroicons-check-circle"
        title="Update List Name"
        class="max-w-[29rem]"
      >
        <template #content>
          <vee-text-field
            name="name"
            label="List name"
          />
        </template>
        <template #footer>
          <v-button
            text="Cancel"
            variant="outlined"
            color="light"
            block
            @click="closeDialog('editListName')"
          />
          <v-button
            text="Save"
            block
          />
        </template>
      </dialog-card>
    </vee-form>

    <div class="container pt-8">
      <template v-if="showSkeleton">
        <bulk-email-table-skeleton />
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
        <v-grid>
          <v-cell
            :span-x="{
              base: 12,
              sm: 8,
            }"
            class="flex items-center space-x-4"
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
            <div>
              <div class="flex flex-1 items-center">
                <v-heading-2>List name</v-heading-2>
                <v-button
                  class="ml-2"
                  color="light"
                  variant="text"
                  icon="i-heroicons-pencil-square"
                  @click="openDialog('editListName')"
                />
              </div>

              <v-text>Uploaded 9/20/23 at 5:45 pm</v-text>
            </div>
          </v-cell>
          <v-cell
            :span-x="{
              base: 12,
              sm: 4,
            }"
            class="flex items-center space-x-2 sm:justify-end"
          >
            <dialog-bulk-email-recent-exports
              v-model="dialogs.recentExports"
              @new-export="openDialog('export')"
              @close="closeDialog('recentExports')"
            />

            <dialog-bulk-email-export
              v-model="dialogs.export"
              @close="closeDialog('export')"
            />

            <v-button
              text="Export"
              color="light"
              variant="outlined"
              prepend-icon="i-heroicons-cloud-arrow-down"
              @click="openDialog('recentExports')"
            />

            <v-button
              text="Delete"
              color="light"
              variant="outlined"
              prepend-icon="i-heroicons-trash"
              @click="openDialog('deleteListConfirm')"
            />
          </v-cell>
        </v-grid>

        <bulk-email-table :emails="selectedList[0].data" />
      </template>
    </div>

    <v-dialog
      v-if="selectedList && selectedList[0].status === 'unverified'"
      :model-value="true"
      persistent
      scroll-strategy="block"
    >
      <div
        class="mx-auto mt-24 max-w-[43.5rem] rounded-lg bg-white p-14 shadow-md"
      >
        <v-heading-1>Verify your list to see the results. </v-heading-1>
        <v-text class="mt-6">
          Click the button below and watch our state-of-the-art email
          verification engine verify all 2,504 emails in your list, “Cold email
          list.csv”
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
