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

      <div class="ml-20 hidden space-x-2 lg:flex">
        <v-button
          size="sm"
          variant="text"
          color="white"
          class="!rounded-full hover:bg-[#8a6be01a]"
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
          size="sm"
          variant="text"
          color="white"
          class="!rounded-full hover:bg-[#8a6be01a]"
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
          size="sm"
          variant="text"
          color="white"
          class="!rounded-full hover:bg-[#8a6be01a]"
          active-class="active-appbar-link"
          to="/api"
        >
          <span class="appbar-link__text"> Api </span>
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
        <div class="text-right">
          <v-heading-2 class="text-[#D7D5DE]">0</v-heading-2>
          <v-text
            tag="div"
            variant="body-2"
            class="text-[#9C99A4]"
          >
            Credit Balance
          </v-text>
        </div>

        <hr class="mx-6 h-6 border border-[#393640]" />

        <v-button
          variant="tonal"
          size="sm"
          @click="openDialog('pricingCalculator')"
        >
          <template #prepend>
            <span
              class="bg-brand-500 -ml-[18px] flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-[#252329]"
            >
              <v-icon
                class="text-[#252329]"
                size="xs"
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
  color: #9c99a4;
}

.active-appbar-link .appbar-link__text {
  color: #e7e4ee;
}
</style>
