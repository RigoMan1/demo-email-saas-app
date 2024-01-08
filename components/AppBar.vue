<script setup lang="ts">
const { dialogs, openDialog } = useDialogManager({
  pricingCalculator: false,
  creditSubscription: false,
  checkOut: false,
});
</script>

<template>
  <VAppBar class="w-full bg-[#252329]">
    <div class="flex h-full w-full items-center justify-between pl-8 pr-2">
      <AppLogo
        light
        purple
      />

      <app-bar-page-links class="hidden md:ml-8 md:flex lg:ml-16" />

      <div class="flex-1" />

      <div class="hidden items-center md:flex">
        <div class="text-right leading-none">
          <v-heading-2 class="text-[#D7D5DE]">2,856</v-heading-2>
          <span class="text-[13px] text-[#9C99A4]"> Credit Balance </span>
        </div>

        <hr class="mx-6 h-6 border border-[#393640]" />

        <v-button
          variant="tonal"
          size="sm"
          @click="openDialog('pricingCalculator')"
        >
          <template #prepend>
            <span
              class="-ml-[18px] flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-[#252329] bg-primary-500"
            >
              <v-icon
                class="text-[#252329]"
                scale="14px"
                name="i-heroicons-solid-plus"
              />
            </span>
          </template>
          <span>Buy Credits</span>
        </v-button>

        <pricing-calculator
          v-model="dialogs.pricingCalculator"
          @subscribe="openDialog('creditSubscription')"
          @check-out="openDialog('checkOut')"
        />

        <dialog-credit-subscription
          v-model="dialogs.creditSubscription"
          @check-out="openDialog('checkOut')"
        />

        <dialog-checkout v-model="dialogs.checkOut" />
      </div>

      <AppBarMenu @buy-credits="openDialog('creditSubscription')" />
    </div>
  </VAppBar>
</template>

<style></style>
