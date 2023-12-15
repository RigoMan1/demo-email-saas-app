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

const { openDialog } = useDialogManager({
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
    style="z-index: 10"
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
          size="sm"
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
              v-if="list.status === 'processing' || list.status === 'uploading'"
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
              <v-text v-if="list.status === 'uploading'"> Uploading... </v-text>
            </div>
          </div>
        </v-list-item>
      </v-list>
    </div>
  </VNavigationDrawer>
</template>
