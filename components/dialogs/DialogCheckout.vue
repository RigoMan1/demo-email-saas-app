<script setup lang="ts">
import { useBillingStore } from '~/stores/useBillingStore';

const { paymentMethods } = storeToRefs(useBillingStore());

defineProps<{
  checkoutType: 'subscription' | 'one-time-purchase';
}>();

const dialog = defineModel<boolean>();
const { dialogs, openDialog, closeDialog } = useDialogManager({
  paymentMethods: false,
  taxId: false,
});

const SALES_TAX_RATE = 0.0775;
const subtotal = ref(30.0);
const totalDue = ref(subtotal.value + subtotal.value * SALES_TAX_RATE);

const selectedPaymentMethod = computed(() => paymentMethods.value[0]);

function purchase() {
  console.log('Purchase', selectedPaymentMethod.value);
}

function subscribe() {
  console.log('Subscribe', selectedPaymentMethod.value);
}

const taxIdOptions = [
  {
    name: 'option-1',
    value: 'option-1',
  },
  {
    name: 'option-2',
    value: 'option-2',
  },
  {
    name: 'option-3',
    value: 'option-3',
  },
];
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

        <dialog-add-payment-method
          v-model="dialogs.paymentMethods"
          @close="dialogs.paymentMethods = false"
        />

        <v-button
          v-if="paymentMethods.length === 0"
          variant="outlined"
          color="light"
          class="!flex w-full !justify-between"
          append-icon="i-heroicons-solid-plus"
          @click="dialogs.paymentMethods = true"
        >
          <div class="flex items-center">
            <v-icon
              size="lg"
              name="i-heroicons-solid-credit-card"
            />
            <span class="ml-3">Add Payment method</span>
          </div>
        </v-button>

        <v-select
          v-else
          v-model="selectedPaymentMethod"
          :items="paymentMethods"
          item-text="number"
          item-value="name"
          class="mb-2 text-gray-500"
        >
          <template #label>
            <v-text
              class="mb-3 text-gray-500"
              variant="subtitle-1"
            >
              Choose a payment method
            </v-text>
          </template>
          <template #dropdown-button="{ selectedItem }">
            <v-text
              tag="div"
              variant="subtitle-1"
              class="flex items-center"
            >
              <credit-card-icon
                :type="selectedItem.cardType"
                size="small"
              />

              <v-text
                variant="subtitle-1"
                class="ml-3 text-[#344054]"
              >
                {{ selectedItem.label }}
              </v-text>

              <span class="ml-4 flex items-center gap-1">
                <span class="text-xs">• • • •</span>
                {{ selectedItem.number }}
              </span>
            </v-text>
          </template>

          <template #menu-option="{ item, selected }">
            <v-text
              tag="div"
              variant="subtitle-1"
              class="flex items-center"
            >
              <credit-card-icon
                :type="item.cardType"
                size="small"
              />

              <v-text
                variant="subtitle-1"
                class="ml-3 text-[#344054]"
                :class="{ 'text-primary-500': selected }"
              >
                {{ item.label }}
              </v-text>

              <span class="ml-4 flex items-center gap-1">
                <span class="text-xs">• • • •</span>
                {{ item.number }}
              </span>
            </v-text>
          </template>

          <template #footer>
            <button
              unstyled
              class="flex w-full justify-between rounded px-2 py-2 text-[#344054] hover:bg-[#EDEFF2]"
              color="light"
              @click="openDialog('paymentMethods')"
            >
              <v-icon
                size="lg"
                name="i-heroicons-solid-credit-card"
                class="text-[#667085]"
              />

              <v-text
                span="tag"
                class="ml-2"
                variant="subtitle-1"
              >
                Add Payment method
              </v-text>

              <div class="flex-1" />

              <v-icon
                size="lg"
                name="i-heroicons-solid-plus"
              />
            </button>
          </template>
        </v-select>

        <template v-if="selectedPaymentMethod">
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

          <div class="my-5 text-center">
            <v-text variant="body-2">
              Need a Tax ID on your invoice?
              <v-button
                unstyled
                class="rounded px-0.5 text-primary-600 underline hover:text-primary-700"
                @click="openDialog('taxId')"
              >
                Click here
              </v-button>
              to set one now.
            </v-text>
          </div>

          <dialog-card
            v-model="dialogs.taxId"
            title="Set Tax ID"
          >
            <template #content>
              <v-combobox
                :items="taxIdOptions"
                label="Type"
              />

              <vee-text-field
                class="mt-8"
                label="Tax ID"
                name="taxId"
                placeholder="Enter your tax ID"
              />
            </template>
            <template #footer>
              <div class="flex-1" />
              <v-button
                variant="outlined"
                color="light"
                text="cancel"
                @click="closeDialog('taxId')"
              />
              <v-button text="save changes" />
            </template>
          </dialog-card>
        </template>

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
