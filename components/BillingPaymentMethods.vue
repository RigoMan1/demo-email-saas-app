<script setup lang="ts">
import { useBillingStore } from '~/stores/useBillingStore';

const { paymentMethods, selectedPaymentMethod } =
  storeToRefs(useBillingStore());

const { dialogs, openDialog, closeDialog } = useDialogManager({
  removePaymentConfirm: false,
  removePaymentSuccess: false,
  setPaymentDefaultAlert: false,
  paymentMethodForm: false,
  paymenthMethodLoading: false,
});

const sortedPaymentMethods = computed(() => {
  return paymentMethods.value
    .slice()
    .sort((a, b) => Number(b.default) - Number(a.default));
});

// TODO
// function removePaymentMethod(number: string) {
//   // simulate loading
//   // openDialog('paymenthMethodLoading');
//   setTimeout(() => {
//     paymentMethods.splice(
//       paymentMethods.findIndex((method) => method.number === number),
//       1
//     );
//     closeDialog('paymenthMethodLoading');
//     openDialog('removePaymentSuccess');
//   }, 1000);
// }

function removePaymentMethod(number: string) {
  paymentMethods.value.length = 0;
  selectedPaymentMethod.value = null;
  openDialog('removePaymentSuccess');
}

function setDefaultPaymentMethod(number: string) {
  // simulate loading
  openDialog('paymenthMethodLoading');
  setTimeout(() => {
    paymentMethods.value.forEach((method) => {
      method.default = false;
    });

    const selectedMethod = paymentMethods.value.find(
      (method) => method.number === number
    );
    if (selectedMethod) {
      selectedMethod.default = true;
    }
    closeDialog('paymenthMethodLoading');
  }, 1000);
}
</script>

<template>
  <settings-card
    title="Payment Methods"
    hide-footer
    class="overflow-hidden"
  >
    <v-dialog
      v-model="dialogs.paymenthMethodLoading"
      persistent
      contained
      style="
        --v-overlay-scrim-color: #fff;
        --v-overlay-scrim-opacity: 0.8;
        --v-overlay-scrim-blur: 2px;
        z-index: 1000;
      "
    >
      <div class="flex h-full items-center justify-center">
        <v-progress-circular
          indeterminate
          color="primary"
          size="sm"
        />
        <v-text
          variant="subtitle-2"
          class="ml-3"
        >
          Setting default payment method...
        </v-text>
      </div>
    </v-dialog>

    <template #header-actions>
      <v-button
        text="Add New"
        size="sm"
        @click="openDialog('paymentMethodForm')"
      />
    </template>

    <!-- credit card tile -->
    <div class="space-y-6">
      <div
        v-for="paymentMethod in sortedPaymentMethods"
        :key="paymentMethod.number"
        class="flex items-center"
      >
        <credit-card-icon :type="paymentMethod.cardType" />
        <div class="ml-3">
          <div>
            <v-text
              tag="div"
              variant="subtitle-1"
              class="flex items-center"
            >
              <v-text
                variant="subtitle-1"
                class="text-[#344054]"
              >
                {{ paymentMethod.label }}
              </v-text>

              <span class="ml-4 flex items-center gap-1">
                <span class="text-xs">• • • •</span>
                {{ paymentMethod.number }}
              </span>
            </v-text>
            <v-text
              variant="subtitle-2"
              class="mt-0.5"
            >
              Expires {{ paymentMethod.expiry }}
            </v-text>
          </div>
        </div>

        <div class="flex-1" />

        <v-text
          v-if="paymentMethod.default"
          variant="caption"
          class="mr-3 uppercase"
        >
          Default
        </v-text>

        <v-menu
          location="bottom end"
          offset="8"
          scroll-strategy="close"
        >
          <template #activator="{ props }">
            <v-button
              v-bind="props"
              variant="tonal"
              color="light"
              icon="i-heroicons-solid-ellipsis-vertical"
              size="xs"
            />
          </template>
          <div class="px-1 py-2">
            <v-list-item
              class="p-2 rounded font-medium text-[#344054] hover:bg-gray-100"
              @click="setDefaultPaymentMethod(paymentMethod.number)"
            >
              <v-icon
                class="text-[#9EA7B7]"
                name="i-heroicons-solid-check-circle"
              />
              <span class="ml-4">Set Default</span>
            </v-list-item>

            <v-list-item
              class="p-2 rounded font-medium text-[#344054] hover:bg-gray-100"
              @click="openDialog('removePaymentConfirm')"
            >
              <v-icon
                class="text-[#9EA7B7]"
                name="i-heroicons-solid-trash"
              />
              <span class="ml-4">Remove</span>
            </v-list-item>
          </div>
        </v-menu>
      </div>
    </div>
  </settings-card>

  <dialog-alert
    v-model="dialogs.removePaymentConfirm"
    title="Are you sure you want to remove this payment method?"
    icon-color="error"
    icon="i-heroicons-exclamation-circle"
    primary-action-text="Remove"
    primary-action-color="error"
    secondary-action-text="Cancel"
    @click:primary-action="removePaymentMethod('')"
    @click:secondary-action="closeDialog('removePaymentConfirm')"
  />

  <dialog-alert
    v-model="dialogs.removePaymentSuccess"
    title="Payment method was removed"
    icon="i-heroicons-check-circle"
    primary-action-text="Done"
    @click:primary-action="closeDialog('removePaymentSuccess')"
  />

  <dialog-alert
    v-model="dialogs.setPaymentDefaultAlert"
    title="Please add a different payment method before removing this one."
    icon="i-heroicons-exclamation-circle"
    primary-action-text="Ok"
    @click:primary-action="closeDialog('setPaymentDefaultAlert')"
  />

  <dialog-add-payment-method
    v-model="dialogs.paymentMethodForm"
    @close="closeDialog('paymentMethodForm')"
  />
</template>
