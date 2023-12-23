<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean;
}>();

const emit = defineEmits(['update:modelValue']);

const dialog = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit('update:modelValue', value);
  },
});

const SALES_TAX_RATE = 0.0775;
const subtotal = ref(30.0);
const totalDue = ref(subtotal.value + subtotal.value * SALES_TAX_RATE);

const paymentMethods = ref([
  {
    name: 'MasterCard',
    number: '**** **** **** 1220',
    icon: 'mastercard-icon',
  },
]);

const selectedPaymentMethod = ref(paymentMethods.value[0]);

function purchase() {
  console.log('Purchase', selectedPaymentMethod.value);
}
// class="w-[30rem]"
</script>

<template>
  <v-dialog
    v-model="dialog"
    persistent
    width="480px"
  >
    <simple-card
      title="Complete your order"
      closeable
      sticky
      @close="dialog = false"
    >
      <template #content>
        <!-- Order Summary -->
        <div class="rounded-lg bg-[#EDEFF2]">
          <div class="flex justify-between border-b border-[#C8CDD4] p-5">
            <div>
              <div class="text-2xl font-semibold text-[#101828]">5,000</div>
              <v-text variant="subtitle-1">credits</v-text>
            </div>
            <div>
              <div class="text-right text-2xl font-semibold text-[#101828]">
                $30
              </div>
              <v-text variant="subtitle-1">one-time</v-text>
            </div>
          </div>

          <div class="space-y-3 px-5 py-6">
            <v-text
              variant="subtitle-1"
              class="flex justify-between"
            >
              <span>Subtotal</span>
              <span>${{ subtotal }}</span>
            </v-text>
            <v-text
              variant="subtitle-1"
              class="flex justify-between"
            >
              <span>Sales tax (7.75%)</span>
              <span>{{ subtotal * SALES_TAX_RATE }}</span>
            </v-text>
            <v-text
              variant="subtitle-1"
              class="flex justify-between font-bold"
            >
              <span>Total due today</span>
              <span class="text-[#101828]">{{ totalDue }}</span>
            </v-text>
          </div>
        </div>

        <!-- Payment Methods -->
        <v-divider class="-mx-8 my-8" />

        <vee-text-field
          id="payment-methods"
          name="payment-methods"
          class="vee-text-field"
        >
          <template #label>
            <v-text
              class="mb-2 text-gray-500"
              variant="subtitle-1"
              tag="span"
            >
              Choose a payment method
            </v-text>
          </template>
        </vee-text-field>

        <v-button
          class="mt-6"
          text="Purchase"
          block
          @click="purchase"
        />

        <div class="my-4 text-center">
          <v-text variant="body-2">
            Need a Tax ID on your invoice?
            <v-button
              unstyled
              class="rounded px-0.5 text-primary-600 underline hover:text-primary-700"
            >
              Click here
            </v-button>
            to set one now.
          </v-text>
        </div>

        <v-divider
          text="OR"
          class="-mx-6 my-10"
        />

        <v-button
          block
          class="mb-2 !bg-[#FFC34B]"
        >
          <nuxt-img
            class="h-6"
            src="/images/paypal.svg"
          />
        </v-button>
      </template>
    </simple-card>
  </v-dialog>
</template>
