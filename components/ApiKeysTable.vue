<script setup lang="ts">
import type { ApiKeyData } from '../pages/api.vue';

const { dialogs, openDialog } = useDialogManager({
  apiKeyManager: false,
  otherDialog: false,
});

const tableHeaders = ref([
  {
    key: 'name',
    label: 'Name',
    width: '15%',
  },
  {
    key: 'key',
    label: 'Key',
    width: '20%',
  },
  {
    key: 'type',
    label: 'Type',
    width: '10%',
  },
  {
    key: 'test',
    label: 'Test',
    width: '10%',
  },
  {
    key: 'manage',
    label: '',
    width: '10%',
  },
]);

defineProps<{
  apiKeysData: ApiKeyData[];
}>();

const getColor = (type: string) => {
  if (type === 'public') return 'info';
  if (type === 'private') return 'primary';
  if (type === 'test') return 'light';
};

const chipColor = computed(() => (type: string) => getColor(type));

const tooltipVisibility: Ref<Record<string, boolean>> = ref({});
const showTooltip = (key: string) => {
  tooltipVisibility.value[key] = true;

  setTimeout(() => {
    tooltipVisibility.value[key] = false;
  }, 1000);
};

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text);

  showTooltip(text);
}

const selectedApiKey = ref<ApiKeyData | undefined>();
function handleManageApiKeyClick(apiKey: ApiKeyData) {
  selectedApiKey.value = apiKey;

  openDialog('apiKeyManager');
}

function clearSelectedApiKey() {
  setTimeout(() => {
    selectedApiKey.value = undefined;
  }, 500);
}
</script>

<template>
  <div class="overflow-auto">
    <dialog-api-key
      v-model="dialogs.apiKeyManager"
      :data="selectedApiKey"
      @close="clearSelectedApiKey"
    />

    <table class="min-w-full">
      <thead class="mb-1 h-[25px] bg-gray-100">
        <tr>
          <th
            v-for="header in tableHeaders"
            :key="header.key"
            scope="col"
            class="text-left text-xs font-semibold uppercase tracking-wide text-gray-600 first:pl-5 last:text-right"
            :style="{ width: header.width }"
          >
            {{ header.label }}

            <v-icon
              v-if="header.key === 'test'"
              class="mb-0.5 text-gray-400"
              name="i-heroicons-solid-information-circle"
              size="sm"
            >
              <client-only>
                <v-tooltip
                  open-on-hover
                  location="top center"
                  activator="parent"
                >
                  <div class="v-tooltip__content">
                    <div>
                      API keys with test mode enabled will return randomly
                      generated API responses. This is useful during
                      development.k
                    </div>

                    <div class="mt-4">
                      Requests to test keys do not cost any credits.
                    </div>
                  </div>
                </v-tooltip>
              </client-only>
            </v-icon>
          </th>
        </tr>
      </thead>
      <tbody class="mt-1 divide-y divide-gray-200 bg-white">
        <tr
          v-for="data in apiKeysData"
          :key="data.key"
          class="h-14 w-full"
        >
          <td class="pl-5">
            <v-text>{{ data.name }}</v-text>
          </td>

          <td>
            <v-text tag="span">{{ data.key }}</v-text>
            <v-button
              class="ml-2 text-gray-400/80"
              size="xs"
              variant="text"
              :color="null"
              @click="copyToClipboard(data.key)"
            >
              <v-icon name="i-heroicons-solid-clipboard-document" />

              <client-only>
                <v-tooltip
                  activator="parent"
                  :model-value="tooltipVisibility[data.key]"
                  :open-on-hover="false"
                  location="top center"
                >
                  <div
                    class="v-tooltip__content !w-20 !pb-1 !pt-0.5 text-center"
                  >
                    Copied!
                  </div>
                </v-tooltip>
              </client-only>
            </v-button>
          </td>

          <td>
            <v-chip
              :color="chipColor(data.type)"
              :text="data.type"
              label
              hide-tooltip-indicator
              size="xs"
            >
              <template #tooltip>
                <template v-if="data.type === 'private'">
                  Private keys should only be used in server-side code and never
                  exposed to the client.
                </template>
                <template v-if="data.type === 'public'">
                  Public keys can be used in client-side code (e.g. within
                  JavaScript on a website)
                </template>
              </template>
            </v-chip>
          </td>

          <td>
            <v-chip
              :class="{
                '!bg-[#FFDDBD] !text-[#97673C]': data.test === 'yes',
              }"
              :color="null"
              :text="data.test"
              label
              size="xs"
            />
          </td>

          <td class="pr-2 text-right">
            <v-button
              text="manage"
              size="xs"
              variant="text"
              @click="handleManageApiKeyClick(data)"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
