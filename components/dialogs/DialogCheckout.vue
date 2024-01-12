<script setup lang="ts">
defineProps<{
  checkoutType: 'subscription' | 'one-time-purchase';
}>();

const dialog = defineModel<boolean>();

const SALES_TAX_RATE = 0.0775;
const subtotal = ref(30.0);
const totalDue = ref(subtotal.value + subtotal.value * SALES_TAX_RATE);

function purchase() {
  console.log('Purchase');
}

function subscribe() {
  console.log('Subscribe');
}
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
      <div class="p-8 px-8">
        <!-- Order Summary -->

        <div class="rounded-lg bg-[#EDEFF2]">
          <div class="flex justify-between border-b border-[#C8CDD4] px-5 py-4">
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

          <div class="space-y-3 px-5 py-5">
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
              <span>${{ (subtotal * SALES_TAX_RATE).toFixed(2) }}</span>
            </v-text>
            <v-text
              variant="subtitle-1"
              class="flex justify-between font-bold"
            >
              <span>Total due today</span>
              <span class="text-[#101828]">${{ totalDue.toFixed(2) }}</span>
            </v-text>
          </div>
        </div>

        <!-- Payment Methods -->
        <v-divider class="-mx-8 my-8" />

        <credit-card-select>
          <v-button
            v-if="checkoutType === 'one-time-purchase'"
            class="mt-4"
            text="Purchase"
            block
            @click="purchase"
          />

          <v-button
            v-if="checkoutType === 'subscription'"
            class="mt-4"
            text="Subscribe"
            block
            @click="subscribe"
          />
        </credit-card-select>

        <template v-if="checkoutType === 'one-time-purchase'">
          <v-divider
            text="OR"
            class="-mx-6 mb-12 mt-10 text-sm"
          />

          <v-button
            block
            class="!bg-[#FFC34B]"
          >
            <nuxt-img
              class="h-6"
              src="/images/paypal.svg"
            />
          </v-button>
        </template>
      </div>
    </simple-card>
  </v-dialog>
</template>
