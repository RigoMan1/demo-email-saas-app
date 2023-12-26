<script setup lang="ts">
import { Ripple as vRipple } from '~/modules/sui/runtime/directives/ripple';

const emit = defineEmits(['cancel', 'update:modelValue']);

const props = defineProps<{
  modelValue: boolean;
}>();

const dialog = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit('update:modelValue', value);
  },
});

type ApiKeyType = 'private' | 'public';

const options = [
  {
    type: 'private',
    label: 'Private',
    description:
      'A secret key that should only be used in server-side code and never exposed to the client.',
  },
  {
    type: 'public',
    label: 'Public',
    description:
      'A key which can be used in client-side code (e.g. within JavaScript on a website)',
  },
];

const selectedOption = ref<ApiKeyType>('private');

const testKey = ref(false);
</script>

<template>
  <v-dialog
    v-model="dialog"
    persistent
    width="592px"
  >
    <simple-card
      title="New API Key"
      closeable
      sticky
      @close="dialog = false"
    >
      <template #content>
        <vee-text-field
          id=""
          name=""
          placeholder="enter a name for th is API key"
          label="Name"
        >
        </vee-text-field>

        <div class="mt-8">
          <v-text
            tag="span"
            class="text-[#344054]"
            variant="subtitle-2"
          >
            Type
          </v-text>

          <v-item-group
            v-model="selectedOption"
            class="mt-2 flex space-x-4"
            mandatory
          >
            <v-item
              v-for="option in options"
              :key="option.type"
              v-slot="{ isSelected, toggle }"
              :value="option.type"
            >
              <div
                v-ripple
                class="relative cursor-pointer select-none flex-col rounded-lg border-2 border-gray-200 p-5"
                :class="{
                  'amount-cell--active': isSelected,
                }"
                @click="toggle"
              >
                <v-icon
                  v-if="isSelected"
                  class="!absolute right-2 top-2 text-primary-600"
                  name="i-heroicons-solid-check-circle"
                />

                <v-heading-4 class="text-[#344054]">
                  {{ option.label }}
                </v-heading-4>

                <v-text
                  variant="body-2"
                  class="mt-2"
                >
                  {{ option.description }}
                </v-text>
              </div>
            </v-item>
          </v-item-group>
        </div>

        <vee-text-field
          v-if="selectedOption === 'private'"
          id=""
          name=""
          placeholder="comma-separated list of IP addresses (optional)"
          class="mt-8"
        >
          <template #label>
            <v-text
              tag="span"
              class="mb-2 text-[#344054]"
              variant="subtitle-2"
            >
              Trusted IP Addresses
            </v-text>

            <v-icon
              name="i-heroicons-solid-information-circle"
              class="ml-2 text-gray-400/80"
            >
              <v-tooltip
                activator="parent"
                location="top center"
              >
                <div class="v-tooltip__content">
                  <v-text variant="body-2">
                    Our API will block incoming requests unless they originate
                    from one of the IPs in this list.
                  </v-text>

                  <v-text
                    variant="body-2"
                    class="mt-2"
                  >
                    If you want to allow requests from all IPs, leave this field
                    empty.
                  </v-text>
                </div>
              </v-tooltip>
            </v-icon>
          </template>
        </vee-text-field>

        <vee-text-field
          v-if="selectedOption === 'public'"
          id=""
          name=""
          placeholder="comma-separated list of domains (optional)"
          class="mt-8"
        >
          <template #label>
            <v-text
              tag="span"
              class="mb-2 text-[#344054]"
              variant="subtitle-2"
            >
              Trusted Domains
            </v-text>
            <v-icon
              name="i-heroicons-solid-information-circle"
              class="ml-2 text-gray-400/80"
            >
              <v-tooltip
                activator="parent"
                location="top center"
              >
                <div class="v-tooltip__content">
                  <v-text variant="body-2">
                    Our API will block incoming requests unless they belong to
                    one of the domains in this list.
                  </v-text>

                  <v-text
                    variant="body-2"
                    class="mt-2"
                  >
                    If you want to allow requests from all domains, leave this
                    field empty.
                  </v-text>
                </div>
              </v-tooltip>
            </v-icon>
          </template>
        </vee-text-field>
      </template>
      <!-- test key -->
      <div class="flex space-x-6 border-t px-8 py-6">
        <div>
          <v-switch
            v-model="testKey"
            style="
              --track-active-color: #d99556;
              --track-active-border-color: #d99556;
            "
          />
        </div>
        <div>
          <v-heading-4 class="text-[#344054]"> Test Key </v-heading-4>
          <v-text
            variant="body-2"
            class="mt-1"
          >
            Randomly generates API responses for testing and development.
            (Requests won’t cost any credits)
          </v-text>
        </div>
      </div>
      <!-- actions -->
      <div class="flex justify-end space-x-3 border-t px-6 py-4">
        <v-button
          text="cancel"
          size="sm"
          variant="outlined"
          color="light"
          @click="dialog = false"
        />
        <v-button
          size="sm"
          primary
          text="create api key"
        />
      </div>
    </simple-card>
  </v-dialog>
</template>

<style scoped>
.amount-cell--active {
  @apply border-primary-600 !bg-[#E3D7FF] bg-opacity-25;
}
</style>
