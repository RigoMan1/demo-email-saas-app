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
    <div
      class="mx-auto w-full max-w-[30rem] space-y-8 rounded-lg bg-white p-8 shadow-md"
    >
      <div>
        <v-heading-2>Upload your email list(s) to verify</v-heading-2>
      </div>

      <div>
        <div
          class="mb-4 text-center"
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
              size="lg"
              variant="tonal"
            />

            <v-text class="mt-3">
              <span class="font-bold text-primary-600">Click to upload</span>
              or drag and drop
            </v-text>
            <v-text>CSV, XLS, XLSX, or TXT</v-text>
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

        <div class="max-h-[20rem] overflow-y-auto">
          <div
            v-for="(list, listIndex) in state.filesToUpload"
            :key="list.name"
            class="mt-3 flex space-x-4 rounded-xl border p-4"
          >
            <v-avatar
              icon="i-heroicons-table-cells"
              variant="tonal"
            />

            <div class="flex-1">
              <v-text
                class="!text-[#344054]"
                variant="subtitle-1"
              >
                {{ list.name }}
              </v-text>
              <v-text>{{ humanReadableFileSize(list.size) }}</v-text>
            </div>

            <v-button
              icon="i-heroicons-trash"
              color="light"
              variant="text"
              size="xl"
              class="-mt-2"
              @click="removeFilesFromUploadList(listIndex)"
            />
          </div>
        </div>
      </div>
      <div class="flex space-x-4">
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
