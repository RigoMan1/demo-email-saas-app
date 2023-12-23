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

      <div class="ml-16 hidden space-x-2 lg:flex">
        <v-button
          variant="text"
          color="white"
          class="!rounded-full hover:bg-primary-500"
          active-class="active-appbar-link"
          to="/"
        >
          <span class="appbar-link__text"> Bulk </span>
          <template #prepend>
            <v-avatar
              size="xs"
              class="-ml-1 text-white"
              color="dark"
              icon="i-heroicons-envelope"
            />
          </template>
        </v-button>

        <v-button
          variant="text"
          color="white"
          class="!rounded-full hover:bg-primary-500"
          active-class="active-appbar-link"
          to="/single"
        >
          <span class="appbar-link__text"> Single </span>
          <template #prepend>
            <v-avatar
              size="xs"
              class="-ml-1 text-white"
              color="dark"
              icon="i-heroicons-at-symbol"
            />
          </template>
        </v-button>

        <v-button
          variant="text"
          color="white"
          class="!rounded-full hover:bg-primary-500"
          active-class="active-appbar-link"
          to="/api"
        >
          <span class="appbar-link__text"> API </span>
          <template #prepend>
            <v-avatar
              size="xs"
              class="-ml-1 text-white"
              color="dark"
              icon="i-heroicons-code-bracket"
            />
          </template>
        </v-button>
      </div>

      <div class="flex-1" />

      <div class="hidden items-center sm:flex">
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

        <dialog-credit-subscription v-model="dialogs.creditSubscription" />

        <dialog-checkout v-model="dialogs.checkOut" />
      </div>

      <AppBarMenu />
    </div>
  </VAppBar>
</template>

<style>
.active-appbar-link .v-avatar {
  background-color: theme('colors.primary.600');
  color: #fff;
}

.appbar-link__text {
  @apply font-medium;
  color: #9c99a4;
}

.active-appbar-link .appbar-link__text {
  color: #e7e4ee;
}
</style>
