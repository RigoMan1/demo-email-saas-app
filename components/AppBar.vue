<script setup lang="ts"></script>

<template>
  <VAppBar class="w-full bg-[#252329]">
    <div class="flex h-full items-center justify-between pl-8 pr-2">
      <AppLogo
        light
        purple
      />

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
          <span
            class="bg-brand-500 -ml-7 flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-[#252329]"
          >
            <v-icon
              class="text-[#252329]"
              size="xs"
              name="i-heroicons-plus"
            />
          </span>
          <span>Buy Credits</span>
        </v-button>
      </div>

      <AppBarMenu />
    </div>
  </VAppBar>
</template>

<style></style>
