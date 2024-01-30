<script setup lang="ts">
import { Ripple as vRipple } from '~/modules/sui/runtime/directives/ripple';
import { humanReadableFileSize } from '~/modules/sui/runtime/util';
import { useBulkEmailStore } from '~/stores/useBulkEmailStore';

const emit = defineEmits(['close']);

const { state } = useBulkEmailStore();

const filesToUpload: Ref<File[]> = ref([]);

// TODO: use a third party library for this
function csvToJson(csv: string): EmailSchema[] {
  const lines: string[] = csv.split('\n');
  const result: EmailSchema[] = [];
  const headers: string[] = lines[0].split(',');

  for (let i = 1; i < lines.length; i++) {
    const obj: EmailSchema = {} as EmailSchema;
    const currentline: string[] = lines[i].split(',');

    for (let j = 0; j < headers.length; j++) {
      // @ts-ignore
      obj[headers[j]] = currentline[j];
    }

    result.push(obj);
  }

  return result;
}

function uploadFiles() {
  const reader = new FileReader();

  reader.onload = function (event) {
    const csv = event.target?.result as string;
    const parsedData = csvToJson(csv);

    const id = state.uploadedLists.length + 1;

    const newList = {
      id,
      name: filesToUpload.value[0].name,
      status: 'uploading',
      data: parsedData,
    } as EmailListData;

    state.uploadedLists.unshift(newList);

    setTimeout(() => {
      const list = state.uploadedLists.find((list) => list.id === id);
      if (list) {
        list.status = 'unverified';
      }
    }, 2000);
  };

  reader.readAsText(filesToUpload.value[0]);
}

function addFiles(files: File[]) {
  filesToUpload.value.push(...files);
}

function clearFilesToUpload() {
  filesToUpload.value = [];
}

function removeFilesFromUploadList(index: number) {
  filesToUpload.value.splice(index, 1);
}

// cancel & upload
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

// file input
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
</script>

<template>
  <v-dialog
    width="480px"
    content-class="rounded-lg bg-white p-6 shadow-md"
    persistent
  >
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
          v-for="(list, listIndex) in filesToUpload"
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
        :disabled="filesToUpload.length === 0"
        @click="handleUpload"
      />
    </div>
  </v-dialog>
</template>
