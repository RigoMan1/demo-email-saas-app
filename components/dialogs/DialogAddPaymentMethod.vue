<script setup lang="ts">
import { loadStripe } from '@stripe/stripe-js';
import type { StripeElementStyle } from '@stripe/stripe-js';

const emit = defineEmits(['close']);

const config = useRuntimeConfig();

let stripe = null;
let cardNumber = null;
let cardExpiry = null;
let cardCvc = null;

onMounted(async () => {
  try {
    stripe = await loadStripe(config.public.stripePublishableKey);
    if (!stripe) {
      console.error('Stripe failed to initialize.');
      return;
    }

    const elements = stripe.elements();

    const style: StripeElementStyle = {
      base: {
        color: '#374151',
        fontFamily: 'Inter, sans-serif',
        fontSmoothing: 'antialiased',
        fontSize: '16px',
        '::placeholder': {
          color: '#9CA3AF',
        },
      },
      invalid: {
        color: '#EF4444',
        iconColor: '#EF4444',
      },
    };

    cardNumber = elements.create('cardNumber', { style });
    cardNumber.mount('#card-number-element');

    cardExpiry = elements.create('cardExpiry', { style });
    cardExpiry.mount('#card-expiry-element');

    cardCvc = elements.create('cardCvc', { style });
    cardCvc.mount('#card-cvc-element');
  } catch (error) {
    console.error('Error setting up Stripe:', error);
  }
});

// country data
const countries = ref<any[]>([]);
const initialCountry = ref<any>(null);
onMounted(async () => {
  const baseUrl = 'https://restcountries.com/v3.1/all';
  const fields = 'name,idd,cca2';
  const res = await $fetch<any>(`${baseUrl}?fields=${fields}`);

  countries.value = res
    .map((c: any) => ({
      name: c.name.common,
      code: c.cca2.toLowerCase(),
    }))
    .sort((a: any, b: any) => a.name.localeCompare(b.name));

  // set united states as initial value
  initialCountry.value = countries.value.find(
    (c) => c.name === 'United States'
  );
});
</script>

<template>
  <v-dialog
    width="636px"
    eager
  >
    <simple-card
      title="Add Payment Method"
      closeable
      sticky
      @close="emit('close')"
    >
      <div class="p-8">
        <!-- name -->
        <vee-text-field
          name="full-name"
          label="Full Name"
          placeholder="Enter name on card"
        />

        <!-- address details -->
        <div class="mt-8 grid grid-cols-2 gap-6">
          <vee-text-field
            name="address-line-1"
            label="Address Line 1"
            placeholder="Enter your billing address"
          />
          <vee-text-field
            name="address-line-2"
            label="Address Line 2"
            placeholder="apt, suite, building (optional)"
          />
        </div>

        <div class="mt-8 grid grid-cols-2 gap-6">
          <vee-text-field
            name="city"
            label="City"
            placeholder="Enter your city"
          />
          <vee-text-field
            name="state"
            label="State"
            placeholder="Enter your state"
          />

          <div>
            <v-combobox
              v-if="countries.length > 0"
              :items="countries"
              :initial-value="initialCountry"
              label="Country"
            >
              <template #prepend="{ selectedItem }">
                <flag-emblem :country="selectedItem.code" />
              </template>
              <template #option-prepend="{ item }">
                <flag-emblem :country="item.code" />
              </template>
            </v-combobox>
          </div>

          <vee-text-field
            name="postal-code"
            label="Postal Code"
            placeholder="12345"
            maxlength="5"
          />
        </div>

        <!-- card info -->

        <div class="mt-8">
          <v-text
            tag="label"
            variant="subtitle-2"
            class="text-[#101828]"
          >
            Card Number
          </v-text>
          <div class="stripe-field-container">
            <div
              id="card-number-element"
              class="stripe-field"
            />
            <nuxt-img
              src="/images/card-icons.png"
              class="stripe-field__icon h-6"
            />
          </div>
        </div>

        <div class="mt-8 grid grid-cols-2 gap-6">
          <div class="stripe-field-container">
            <v-text
              tag="label"
              variant="subtitle-2"
              class="text-[#101828]"
            >
              Expiration
            </v-text>
            <div
              id="card-expiry-element"
              class="stripe-field"
            />
          </div>
          <div>
            <v-text
              tag="label"
              variant="subtitle-2"
              class="text-[#101828]"
            >
              CVC
            </v-text>
            <div class="stripe-field-container">
              <div
                id="card-cvc-element"
                class="stripe-field"
              />

              <nuxt-img
                src="/images/cvc-icon.png"
                class="stripe-field__icon h-6"
              />
            </div>
          </div>
        </div>

        <!-- checkbox -->
        <div class="mt-4 inline-flex items-center">
          <label
            class="relative flex cursor-pointer items-center rounded-full"
            htmlFor="check"
          >
            <input
              id="set-as-default"
              type="checkbox"
              class="peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-300 checked:border-primary-800 checked:bg-primary-50"
            />
            <span
              class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-primary-600 opacity-0 peer-checked:opacity-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-3.5 w-3.5"
                viewBox="0 0 20 20"
                fill="currentColor"
                stroke="currentColor"
                stroke-width="1"
              >
                <path
                  fill-rule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </span>
          </label>
          <v-text
            tag="label"
            variant="subtitle-2"
            for="set-as-default"
            class="medium ml-3 text-[#344054]"
          >
            Set as default payment method
          </v-text>
        </div>
      </div>

      <!-- footer -->
      <div class="border-t px-8 py-6">
        <div class="flex w-full space-x-3">
          <v-button
            text="Cancel"
            color="light"
            variant="outlined"
            block
            @click="emit('close')"
          />

          <v-button
            text="Add Payment Method"
            color="primary"
            block
          />
        </div>
      </div>
    </simple-card>
  </v-dialog>
</template>

<style>
.stripe-field-container {
  position: relative;
  margin-bottom: 20px;
}

.stripe-field {
  @apply mt-1 rounded-lg border-2 bg-white px-3.5 py-3 shadow-sm;
  @apply shrink grow basis-0 text-base font-normal leading-normal text-gray-500;
}

.stripe-field__icon {
  @apply absolute right-3 top-1/2 -translate-y-1/2 transform text-gray-400/80;
}

.StripeElement--focus {
  @apply border-primary-600;
}
</style>
