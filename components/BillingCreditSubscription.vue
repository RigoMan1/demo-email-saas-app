<script setup lang="ts">
const { dialogs, openDialog, closeDialog } = useDialogManager({
  creditSubscription: false,
  cancelSubscriptionConfirm: false,
  cancelSubscriptionSuccess: false,
  checkOut: false,
});
</script>

<template>
  <settings-card
    hide-footer
    title="Credits Subscription"
  >
    <div class="flex items-center">
      <nuxt-img
        class="h-[60px] w-[60px]"
        src="/images/calendar-plus-icon.png"
      />
      <div class="ml-4">
        <div>
          <v-text
            class="text-[#344054]"
            variant="subtitle-1"
          >
            <span>Subscribe & Save 15%</span>
            <v-chip
              class="ml-4"
              text="active"
              color="success"
              size="xs"
              label
            />
          </v-text>
          <v-text
            variant="body-2"
            class="mt-0.5"
          >
            Save 15% every month by subscribing to a credits package.
          </v-text>
        </div>
      </div>

      <div class="flex-1" />

      <v-button
        text="Manage"
        size="sm"
        @click="openDialog('creditSubscription')"
      />
    </div>

    <v-text
      class="mt-6 text-green-700"
      variant="body-2"
    >
      <v-icon name="i-heroicons-solid-check-circle" />
      <span class="ml-2">You’re saving $30 per year</span>
    </v-text>

    <!-- dialogs -->
    <dialog-credit-subscription
      v-model="dialogs.creditSubscription"
      :from-billing-page="true"
      @cancel="openDialog('cancelSubscriptionConfirm')"
      @check-out="openDialog('checkOut')"
    />

    <dialog-checkout
      v-model="dialogs.checkOut"
      @close="closeDialog('checkOut')"
    />

    <dialog-alert
      v-model="dialogs.cancelSubscriptionConfirm"
      icon="i-heroicons-exclamation-circle"
      icon-color="error"
      title="Cancel Subscription"
      text="Are you sure you want to cancel your subscription?"
      secondary-action-text="Cancel"
      primary-action-text="Confirm"
      primary-action-color="error"
      @click:secondary-action="closeDialog('cancelSubscriptionConfirm')"
      @click:primary-action="openDialog('cancelSubscriptionSuccess')"
    />

    <dialog-alert
      v-model="dialogs.cancelSubscriptionSuccess"
      icon="i-heroicons-check-circle"
      title="Your subscription was canceled."
      text="You can re-subscribe at any time."
      primary-action-text="Done"
      @click:primary-action="closeDialog('cancelSubscriptionSuccess')"
    />
  </settings-card>
</template>
