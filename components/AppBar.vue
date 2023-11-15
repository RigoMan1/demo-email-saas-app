<script setup lang="ts"></script>

<template>
  <VAppBar class="w-full bg-[#252329]">
    <div class="flex h-full w-full items-center justify-between pl-8 pr-2">
      <AppLogo
        light
        purple
      />

      <div class="ml-20 hidden space-x-2 lg:flex">
        <v-button
          variant="text"
          color="white"
          class="!rounded-full"
          active-class="active-appbar-link"
          text="Bulk"
          to="/"
        >
          <template #prepend>
            <v-avatar
              class="-ml-2 text-white"
              color="dark"
              icon="i-heroicons-envelope"
            />
          </template>
        </v-button>

        <v-button
          variant="text"
          color="white"
          class="!rounded-full"
          text="Single"
          active-class="active-appbar-link"
          to="/single"
        >
          <template #prepend>
            <v-avatar
              class="-ml-2 text-white"
              color="dark"
              icon="i-heroicons-at-symbol"
            />
          </template>
        </v-button>

        <v-button
          variant="text"
          color="white"
          class="!rounded-full"
          text="Api"
          active-class="active-appbar-link"
          to="/api"
        >
          <template #prepend>
            <v-avatar
              class="-ml-2 text-white"
              color="dark"
              icon="i-heroicons-code-bracket"
            />
          </template>
        </v-button>
      </div>

      <div class="flex-1" />

      <div class="hidden items-center sm:flex">
        <div class="text-right">
          <v-heading-2 class="text-white">0</v-heading-2>
          <v-text
            tag="div"
            variant="body-2"
            class="text-[#9C99A4]"
          >
            Credit Balance
          </v-text>
        </div>

        <hr class="mx-6 h-6 border border-[#393640]" />

        <v-button variant="tonal">
          <template #prepend>
            <span
              class="bg-brand-500 -ml-[18px] flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-[#252329]"
            >
              <v-icon
                class="text-[#252329]"
                size="xs"
                name="i-heroicons-plus"
              />
            </span>
          </template>
          <span>Buy Credits</span>
        </v-button>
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
</style>
