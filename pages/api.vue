<script setup lang="ts">
useSeoMeta({ title: 'API - ListCleanser' });

const { dialogs, openDialog, closeDialog } = useDialogManager({
  apiKeyManager: false,
  deleteKeyConfirm: false,
  rollKeyConfirm: false,
  deleteKeySuccess: false,
  rollKeySuccess: false,
});

export type ApiKeyType = 'private' | 'public';
export interface ApiKeyData {
  name: string;
  key: string;
  type: ApiKeyType;
  test: 'yes' | 'no';
  trustedDomains?: string;
  trustedIPs?: string;
}

const apiKeysData: ApiKeyData[] = [
  {
    name: 'live-prod-key-1',
    key: 'key_235t8fvjsjs09wa4tg4w39jfa0j90a',
    type: 'private',
    test: 'no',
  },
  {
    name: 'live-prod-key-2',
    key: 'key_235t8fvjsjs09wa4tg4w39jfa0j90b',
    type: 'public',
    test: 'yes',
  },
  {
    name: 'live-prod-key-3',
    key: 'key_235t8fvjsjs09wa4tg4w39jfa0j90c',
    type: 'public',
    test: 'yes',
  },
  {
    name: 'test-key',
    key: 'key_235t8fvjsjs09wa4tg4w39jfa0j90d',
    type: 'private',
    test: 'no',
  },
];

const selectedApiKey = ref<ApiKeyData | undefined>();
function manageApiKey(apiKey: ApiKeyData) {
  selectedApiKey.value = apiKey;

  openDialog('apiKeyManager');
}

function clearSelectedApiKey() {
  setTimeout(() => {
    selectedApiKey.value = undefined;
  }, 300);
}

function rollKey() {
  openDialog('rollKeySuccess');
}

function deleteKey() {
  openDialog('deleteKeySuccess');
}

const selectedTimeRange = ref({
  name: 'Last 7 days',
  value: 'last-7-days',
});
</script>

<template>
  <div class="container w-full max-w-[1100px] pb-36 pt-10">
    <dialog-api-key
      v-model="dialogs.apiKeyManager"
      :data="selectedApiKey"
      @close="clearSelectedApiKey"
      @roll="openDialog('rollKeyConfirm')"
      @delete="openDialog('deleteKeyConfirm')"
    />

    <cta-card
      v-if="apiKeysData.length === 0"
      title="Email Verification API"
      button-text="Get Started"
      @click-button="openDialog('apiKeyManager')"
    >
      Detect bad email addresses through your own websites and applications with
      our highly accurate and easy-to-integrate JSON-based API.
    </cta-card>

    <div
      v-else
      class="space-y-10"
    >
      <simple-card title="API Usage">
        <template #header-actions>
          <v-select
            v-model="selectedTimeRange"
            class="min-w-[10rem]"
            :items="[
              {
                name: 'Last 7 days',
                value: 'last-7-days',
              },
              {
                name: 'Last 30 days',
                value: 'last-30-days',
              },
              {
                name: 'Last 90 days',
                value: 'last-90-days',
              },
            ]"
          />
        </template>
        <div>
          <div class="px-8 py-2">
            <bulk-stats />
          </div>

          <div class="mt-8 border-t p-8 text-center">
            <!-- <nuxt-img
              class="h-full w-full"
              src="/images/chart-loader.png"
              height="auto"
              alt="API Usage Chart"
            /> -->
            <api-key-chart />
          </div>
        </div>
      </simple-card>

      <simple-card
        title="API Keys"
        class="overflow-hidden"
      >
        <template #header-actions>
          <v-button
            prepend-icon="i-heroicons-solid-plus"
            size="sm"
            text="New API Key"
            @click="openDialog('apiKeyManager')"
          />
        </template>
        <api-keys-table
          :api-keys-data="apiKeysData"
          @manage-key="manageApiKey"
        />
      </simple-card>

      <!-- Selected Card -->
      <simple-card title="How to use the API">
        <div class="px-8 py-7">
          <div
            class="flex flex-col items-center justify-between rounded-lg bg-gray-100 px-8 py-6 sm:flex-row"
          >
            <v-text class="max-w-[300px]">
              Visit our docs to get started with the Email Verification API in
              minutes.
            </v-text>

            <v-button
              class="mt-8 sm:mt-0"
              prepend-icon="i-heroicons-solid-arrow-top-right-on-square"
              text="API Documentation"
              size="sm"
            />
          </div>
        </div>
      </simple-card>

      <dialog-alert
        v-model="dialogs.deleteKeyConfirm"
        icon="i-heroicons-exclamation-circle"
        icon-color="error"
        title="Delete key"
        text="Are you sure you want to permanently delete this API key? All requests made with it will stop working."
        secondary-action-text="Cancel"
        primary-action-color="error"
        primary-action-text="Delete API Key"
        @click:primary-action="deleteKey"
        @click:secondary-action="closeDialog('deleteKeyConfirm')"
      >
        <vee-text-field
          name="key-name"
          class="text-left"
        >
          <template #label>
            Type
            <span class="font-bold"> {name-of-key} </span>
            to confirm
          </template>
        </vee-text-field>
      </dialog-alert>

      <dialog-alert
        v-model="dialogs.rollKeyConfirm"
        icon="i-heroicons-exclamation-circle"
        icon-color="error"
        title="Roll Key"
        text="Are you sure you want to replace this API key? All requests made to the old key will stop working."
        secondary-action-text="Cancel"
        primary-action-color="error"
        primary-action-text="Roll API Key"
        @click:primary-action="rollKey"
        @click:secondary-action="closeDialog('rollKeyConfirm')"
      >
        <vee-text-field
          name="key-name"
          class="text-left"
        >
          <template #label>
            Type
            <span class="font-bold"> {name-of-key} </span>
            to confirm
          </template>
        </vee-text-field>
      </dialog-alert>

      <dialog-alert
        v-model="dialogs.deleteKeySuccess"
        icon="i-heroicons-check-circle"
        title="Your API key was deleted."
        primary-action-text="Done"
        @click:primary-action="closeDialog('deleteKeySuccess')"
      />

      <dialog-alert
        v-model="dialogs.rollKeySuccess"
        icon="i-heroicons-check-circle"
        title="Your API key was replaced."
        primary-action-text="Done"
        @click:primary-action="closeDialog('rollKeySuccess')"
      />
    </div>
  </div>
</template>
