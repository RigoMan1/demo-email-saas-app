<script setup lang="ts">
import { useBulkEmailStore } from '~/stores/useBulkEmailStore';
import type { EmailListData } from '~/stores/useBulkEmailStore';
import { useDisplay } from '~/modules/sui/runtime/composables';

defineProps<{
  modelValue: EmailListData[] | undefined;
}>();

const { xlAndUp, smAndDown, lgAndDown } = useDisplay();
const drawer = xlAndUp;
const isTemporary = lgAndDown;

const drawerWidth = computed(() => {
  return smAndDown.value ? '100%' : 420;
});

const { openDialog, closeDialog, dialogs } = useDialogManager({
  uploadList: false,
});

const { state, verifyEmails } = useBulkEmailStore();

const selectedList = ref<EmailListData[]>();

const emit = defineEmits(['update:modelValue']);
watch(selectedList, (newVal) => {
  emit('update:modelValue', newVal);
  if (!isTemporary.value) return;
  if (newVal) drawer.value = false;
});
</script>

<template>
  <v-button
    style="z-index: 1000"
    class="!fixed left-0 top-1/2 -translate-y-1/2 !rounded-l-none !pl-2 !pr-3"
    @click="drawer = !drawer"
  >
    <v-icon
      name="i-heroicons-bars-2"
      color="light"
    />
  </v-button>
  <VNavigationDrawer
    v-model="drawer"
    :temporary="isTemporary"
    :width="drawerWidth"
    class="bg-[#2D2B32]"
  >
    <div class="flex h-full flex-col text-[#9C99A4]">
      <!-- header -->
      <div class="flex items-center justify-between px-[30px] py-8">
        <div class="w-full">
          <v-heading-2 class="text-[#D7D5DE]">Bulk Checker</v-heading-2>
          <v-text
            class="mt-1"
            variant="body-2"
          >
            {{ state.uploadedLists.length }}
            lists
          </v-text>
        </div>

        <v-button
          prepend-icon="i-heroicons-plus"
          text="New List"
          size="sm"
          @click="
            openDialog('uploadList');
            drawer = false;
          "
        />

        <dialog-bulk-uploader
          v-model="dialogs.uploadList"
          @close="closeDialog('uploadList')"
        />
      </div>

      <v-divider class="-mx-8 !border-[#3D3A43]" />
      <!-- main -->
      <v-list
        v-model:selected="selectedList"
        mandatory
      >
        <v-list-item
          v-for="list in state.uploadedLists"
          v-slot="{ isActive }"
          :key="list.name"
          class="px-8 py-4 font-medium hover:bg-[#3a3840]"
          active-class="bg-[#252329]"
          :value="list"
        >
          <div class="flex">
            <v-avatar
              v-if="list.status === 'verified'"
              :color="null"
              :class="{
                'bg-[#3B354D] !text-primary-500': !isActive,
                'bg-primary-600': isActive,
              }"
              icon="i-heroicons-envelope"
            />
            <v-progress-circular
              v-else
              :color="null"
              style="--vpc-fill-color: #8a6be0; --vpc-track-color: #3b354d"
              model-value="50"
              size="xl"
              class="text-primary-500"
              thickness="2"
            >
              <span class="text-xs">50</span>
              <span class="text-[8px]">%</span>
            </v-progress-circular>
            <div class="ml-3 flex-1 leading-none">
              <v-text
                class="text-[#D7D5DE]"
                variant="body-2"
              >
                {{ list.name }}
              </v-text>
              <span class="text-[13px] text-[#9C99A4]">n/a emails</span>
            </div>

            <div
              v-if="list.status === 'verified'"
              class="flex w-40 flex-col justify-center space-y-2"
            >
              <v-text
                class="text-right"
                variant="subtitle-2"
              >
                93% Deliverable
              </v-text>
              <v-progress-linear
                class="!relative !bottom-0 inline-flex"
                model-value="93"
                color="primary"
                rounded
              />
            </div>

            <v-button
              v-if="list.status === 'unverified'"
              text="Verify"
              prepend-icon="i-heroicons-check"
              :color="null"
              :variant="null"
              class="bg-[#56D95C] !text-[#205022]"
              @click="verifyEmails(list.id)"
            />

            <div
              v-if="list.status === 'processing' || list.status === 'uploading'"
              class="flex items-center space-x-2"
            >
              <v-progress-circular
                color="dark"
                indeterminate
                size="sm"
              />
              <v-text
                v-if="list.status === 'processing'"
                variant="body-2"
                tag="span"
              >
                Processing...
              </v-text>
              <v-text
                v-if="list.status === 'uploading'"
                variant="body-2"
                tag="span"
              >
                Uploading...
              </v-text>
            </div>
          </div>
        </v-list-item>
      </v-list>
    </div>
  </VNavigationDrawer>
</template>
