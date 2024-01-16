<script setup lang="ts">
import { usePricingCalculatorStore } from '@/stores/usePricingCalculatorStore';
import { formatWithCommas, abbreviateNumber } from '@/utils';
import { storeToRefs } from 'pinia';

const { selectAmount, pricingData, isSelectedAmount } =
  usePricingCalculatorStore();

const { customUserAmount } = storeToRefs(usePricingCalculatorStore());

function validateNumericInput(event: Event) {
  const input = event.target as HTMLInputElement;
  const value = input.value;

  if (value === '') return;

  const lastChar = value[value.length - 1];
  if (isNaN(Number(lastChar)) && lastChar !== ',') {
    input.value = value.slice(0, -1);
  }
}
</script>

<template>
  <div>
    <div class="p-6 lg:px-10 lg:pb-10 lg:pt-8">
      <div class="flex items-center justify-between">
        <v-text
          tag="label"
          for="emailCountSelect"
        >
          Choose an amount
        </v-text>

        <v-text variant="subtitle-2"> 1 Credit = 1 Verification </v-text>
      </div>

      <v-grid
        no-gutters
        class="mt-4 gap-4"
        aria-label="Select an amount of emails"
      >
        <v-cell
          v-for="amount in pricingData.presetAmounts"
          :key="amount"
          span-x="4"
        >
          <v-button
            class="amount-cell flex-center h-[100px] w-full !rounded"
            :class="{
              'amount-cell--active': isSelectedAmount(amount),
            }"
            stacked
            variant="outlined"
            :color="null"
            style="--v-button-spacing: 0"
            @click="selectAmount(amount)"
          >
            <template #default>
              <label class="label cursor-pointer font-semibold">
                <span class="hidden lg:inline-block">
                  {{ formatWithCommas(amount) }}
                </span>
                <span class="inline-block lg:hidden">
                  {{ abbreviateNumber(amount) }}
                </span>
              </label>
            </template>
            <template #append>
              <v-text
                class="text-gray-400"
                variant="body-2"
              >
                Credits
              </v-text>
            </template>
          </v-button>
        </v-cell>
      </v-grid>
    </div>

    <div class="border-t px-10 pb-11 pt-9">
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
        <template #label>
          <v-text
            class="mb-2 text-gray-500"
            variant="subtitle-1"
          >
            Or enter a custom amount
          </v-text>
        </template>
      </vee-text-field>
    </div>
  </div>
</template>

<style scoped>
.label {
  @apply text-xl lg:text-2xl;
}

.amount-cell {
  @apply h-[6.25rem] cursor-pointer  select-none flex-col;
  @apply rounded-lg border border-gray-200;
}

.amount-cell--active {
  @apply border-primary-600 !bg-[#E3D7FF] !text-primary-800;
}
</style>
