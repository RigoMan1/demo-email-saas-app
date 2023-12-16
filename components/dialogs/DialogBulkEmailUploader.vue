<script setup lang="ts">
import { Ripple as vRipple } from '~/modules/sui/runtime/directives/ripple';
import { humanReadableFileSize } from '~/modules/sui/runtime/util';
import { useBulkEmailStore } from '~/stores/useBulkEmailStore';

const emit = defineEmits(['close']);

const {
  uploadFiles,
  state,
  addFiles,
  removeFilesFromUploadList,
  clearFilesToUpload,
} = useBulkEmailStore();

const fileInput = ref();

function handleFileInput(event: Event) {
  const input = event.target as HTMLInputElement;
  const files = Array.from(input.files ?? []);

  addFiles(files);
}

const fileInputDropZone = ref<HTMLDivElement>();
function onDrop(files: File[] | null) {
  if (files) {
    addFiles(files);
  }
}
const { isOverDropZone } = useDropZone(fileInputDropZone, onDrop);

function handleUpload() {
  uploadFiles();

  emit('close');

  setTimeout(() => {
    clearFilesToUpload();
  }, 500);
}

function handleCancel() {
  emit('close');

  setTimeout(() => {
    clearFilesToUpload();
  }, 500);
}
</script>

<template>
  <v-dialog>
    <div class="mx-auto w-full max-w-[30rem] rounded-lg bg-white p-6 shadow-md">
      <div>
        <v-heading-3>Upload your email list(s) to verify</v-heading-3>
      </div>

      <div class="mt-6">
        <div
          class="text-center"
          @click="fileInput.click()"
        >
          <div
            ref="fileInputDropZone"
            v-ripple="true"
            class="cursor-pointer rounded-xl border p-4"
            :class="{
              'border-primary-600': isOverDropZone,
            }"
          >
            <v-avatar
              icon="i-heroicons-cloud-arrow-up"
              :color="isOverDropZone ? 'primary' : 'light'"
              variant="tonal"
              style="--v-icon-size: var(--v-icon-size-lg)"
            />

            <v-text
              variant="body-2"
              class="mt-3"
            >
              <span class="font-bold text-primary-600">Click to upload</span>
              or drag and drop
            </v-text>

            <span class="text-xs">CSV, XLS, XLSX, or TXT</span>
          </div>
        </div>

        <input
          ref="fileInput"
          type="file"
          multiple
          accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel, text/plain"
          class="hidden"
          @change="handleFileInput"
        />

        <!-- email list cards -->
        <div class="mt-4 max-h-[20rem] space-y-3 overflow-y-auto">
          <div
            v-for="(list, listIndex) in state.filesToUpload"
            :key="list.name"
            class="flex h-[72px] space-x-4 rounded-xl border py-4 pl-[14px] pr-2"
          >
            <v-avatar
              icon="i-heroicons-solid-table-cells"
              variant="tonal"
              scale="32px"
              style="--v-icon-size: 1rem"
            />

            <div class="flex-1">
              <v-text
                class="!text-[#344054]"
                variant="subtitle-2"
              >
                {{ list.name }}
              </v-text>
              <v-text variant="body-2">{{
                humanReadableFileSize(list.size)
              }}</v-text>
            </div>

            <v-button
              icon="i-heroicons-trash"
              color="light"
              variant="text"
              class="-mt-2"
              @click="removeFilesFromUploadList(listIndex)"
            />
          </div>
        </div>
      </div>

      <div class="mt-8 flex space-x-4">
        <v-button
          text="Cancel"
          variant="outlined"
          color="light"
          block
          @click="handleCancel"
        />
        <v-button
          text="Upload"
          block
          :disabled="state.filesToUpload.length === 0"
          @click="handleUpload"
        />
      </div>
    </div>
  </v-dialog>
</template>
