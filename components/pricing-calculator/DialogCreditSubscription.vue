<script setup lang="ts">
import { formatWithCommas } from '@/utils';

const presets = [
  {
    qty: 5000,
    label: 'per month',
    save: '12.50',
  },
  {
    qty: 20000,
    label: 'per quarter',
    save: '46.20',
  },
  {
    qty: 80000,
    label: 'per year',
    save: '108.00',
  },
];

const selectedPreset = ref(presets[0]);
function selectFrequency(preset: any) {
  selectedPreset.value = preset;
}

function validateNumericInput() {}

const customUserAmount = ref(0);

const isActive = computed(
  () => (preset: any) => preset.qty === selectedPreset.value.qty
);

const emit = defineEmits(['cancel', 'checkOut', 'updateSubscription']);

defineProps<{
  fromBillingPage?: boolean;
}>();

const dialog = defineModel<boolean>();

function handleNext() {
  dialog.value = false;
  if (customUserAmount.value > 0 || selectedPreset.value.qty != 5000) {
    emit('checkOut');
  } else {
    emit('updateSubscription');
  }
}
</script>

<template>
  <v-dialog
    v-model="dialog"
    persistent
    width="640px"
  >
    <simple-card
      title="New Credits Subscription"
      closeable
      sticky
      @close="dialog = false"
    >
      <template #content>
        <vee-text-field
          id="emailCountInput"
          v-model="customUserAmount"
          name="emailCountInput"
          inputmode="numeric"
          placeholder="1,000"
          maxlength="12"
          size="lg"
          @input="validateNumericInput($event)"
        >
          <template #labelHint>
            <v-button
              v-if="fromBillingPage"
              text="cancel"
              unstyled
              class="rounded px-1 capitalize underline hover:text-primary-600"
              @click="emit('cancel')"
            />
          </template>
          <template #label>
            <v-text
              class="mb-2 text-gray-500"
              variant="subtitle-1"
            >
              Enter amount of credits
            </v-text>
          </template>
        </vee-text-field>

        <div class="mt-8 flex items-center justify-between">
          <v-text
            tag="label"
            for="emailCountSelect"
          >
            Choose a frequency
          </v-text>
        </div>

        <v-grid
          no-gutters
          class="mt-4 gap-4"
          aria-label="Select an amount of emails"
        >
          <v-cell
            v-for="preset in presets"
            :key="preset.label"
            :span-x="{
              base: 12,
              sm: 4,
            }"
          >
            <v-button
              class="amount-cell flex-center !h-[140px] w-full space-y-0.5 !rounded-lg"
              :class="{
                'amount-cell--active': isActive(preset),
              }"
              stacked
              variant="outlined"
              :color="null"
              @click="selectFrequency(preset)"
            >
              <template #default>
                <v-icon
                  v-if="isActive(preset)"
                  class="!absolute right-2 top-2"
                  name="i-heroicons-solid-check-circle"
                />
                <label class="cursor-pointer text-2xl font-semibold">
                  {{ formatWithCommas(preset.qty) }}
                </label>
              </template>
              <template #append>
                <div>
                  <v-text
                    class="lowercase"
                    variant="body-2"
                  >
                    {{ preset.label }}
                  </v-text>
                  <v-chip
                    label
                    color="success"
                    :class="{
                      '!bg-primary-600 !text-white': isActive(preset),
                    }"
                    class="mt-3 !capitalize"
                  >
                    Save ${{ preset.save }}
                  </v-chip>
                </div>
              </template>
            </v-button>
          </v-cell>
        </v-grid>

        <v-alert
          class="mt-6"
          icon="i-heroicons-information-circle"
          text="Credits get added to your account at the start of each billing cycle and never expire."
          color="light"
        />
      </template>

      <template #footer>
        <!-- flex-col -->
        <div
          class="flex w-full flex-col items-center justify-center space-y-8 sm:flex-row sm:justify-between sm:space-y-0"
        >
          <div>
            <div class="flex items-center space-x-2 text-[40px] leading-tight">
              <span
                class="relative select-none text-center font-bold text-[#101828]"
              >
                $00
              </span>
              <v-text
                tag="span"
                class="ml-2 inline-block"
              >
                /month
              </v-text>
            </div>

            <div>
              <v-text variant="body-2">
                <span class="font-semibold"> $0.00</span>

                <span class="ml-2">per credit</span>
              </v-text>
            </div>
          </div>

          <v-button
            text="Next"
            append-icon="i-heroicons-arrow-right"
            size="xl"
            class="w-full sm:w-auto"
            @click="handleNext"
          />
        </div>
      </template>
    </simple-card>
  </v-dialog>
</template>

<style scoped>
.amount-cell {
  @apply h-[6.25rem] cursor-pointer  select-none flex-col;
  @apply rounded-lg border border-gray-200;
}

.amount-cell--active {
  @apply border-primary-600 !bg-[#E3D7FF] text-primary-600;
}
</style>
