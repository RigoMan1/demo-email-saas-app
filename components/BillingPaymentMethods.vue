<script setup lang="ts">
const { dialogs, openDialog, closeDialog } = useDialogManager({
  removePaymentConfirm: false,
  removePaymentSuccess: false,
  setPaymentDefaultAlert: false,
  paymentMethodForm: false,
  paymenthMethodLoading: false,
});

const paymentMethods = reactive([
  {
    id: '1',
    type: 'Master Card',
    number: '•••• 1200',
    expires: '12/2026',
    default: true,
  },
  {
    id: '2',
    type: 'Visa',
    number: '•••• 1201',
    expires: '12/2026',
    default: false,
  },
  {
    id: '3',
    type: 'Discover',
    number: '•••• 1202',
    expires: '12/2026',
    default: false,
  },
  {
    id: '4',
    type: 'American Express',
    number: '•••• 1203',
    expires: '12/2026',
    default: false,
  },
]);

const sortedPaymentMethods = computed(() => {
  return paymentMethods
    .slice()
    .sort((a, b) => Number(b.default) - Number(a.default));
});

// TODO
function removePaymentMethod(number: string) {
  console.log('removePaymentMethod', number);
  if (paymentMethods.length === 1) {
    openDialog('setPaymentDefaultAlert');
    return;
  }

  const selectedMethod = paymentMethods.find(
    (method) => method.number === number
  );

  if (selectedMethod) {
    paymentMethods.splice(paymentMethods.indexOf(selectedMethod), 1);
    openDialog('removePaymentSuccess');
  }
}

function setDefaultPaymentMethod(number: string) {
  // simulate loading
  openDialog('paymenthMethodLoading');
  setTimeout(() => {
    paymentMethods.forEach((method) => {
      method.default = false;
    });

    const selectedMethod = paymentMethods.find(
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
        <div class="h-10 w-10 rounded bg-gray-300">
          <!-- placeholder -->
        </div>
        <div class="ml-3">
          <div>
            <v-text
              class="text-[#344054]"
              variant="subtitle-1"
            >
              <span>{{ paymentMethod.type }}</span>
              <span class="ml-4 text-[#6C7789]">
                {{ paymentMethod.number }}
              </span>
            </v-text>
            <v-text
              variant="body-2"
              class="mt-0.5"
            >
              Expires 10/2023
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
          <div>
            <v-list-item
              class="px-4 py-3 font-medium text-[#344054]"
              @click="setDefaultPaymentMethod(paymentMethod.number)"
            >
              <v-icon
                class="text-[#9EA7B7]"
                name="i-heroicons-solid-check-circle"
              />
              <span class="ml-4">Set Default</span>
            </v-list-item>

            <v-list-item
              class="px-4 py-3 font-medium text-[#344054]"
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
    @click:primary-action="closeDialog('removePaymentConfirm')"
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
