<script setup lang="ts">
const emit = defineEmits(['buy-credits']);
</script>

<template>
  <v-menu
    offset="20 0"
    transition="slide-y-transition"
    width="100%"
    scroll-strategy="close"
  >
    <template #activator="{ props }">
      <v-button
        icon="i-heroicons-bars-3"
        variant="text"
        size="xl"
        color="white"
        v-bind="props"
        class="md:!hidden"
      />
    </template>
    <div class="md:!hidden">
      <div class="border-b py-4 text-center">
        <app-bar-page-links light />
      </div>

      <!-- profile tile -->
      <div class="border-b">
        <slot />
      </div>

      <!-- credit info -->
      <div class="flex items-center justify-between border-b p-4">
        <div class="leading-none">
          <v-heading-2>2,856</v-heading-2>
          <span class="text-[13px]"> Credit Balance </span>
        </div>
        <v-button
          size="sm"
          @click="emit('buy-credits')"
        >
          <template #prepend>
            <span
              class="-ml-[18px] flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-white bg-primary-500"
            >
              <v-icon
                class="text-white"
                scale="14px"
                name="i-heroicons-solid-plus"
              />
            </span>
          </template>
          <span>Buy Credits</span>
        </v-button>
      </div>

      <!-- settings links -->
      <div class="flex p-4">
        <div class="flex-1 space-y-1">
          <v-list-item
            v-for="item in [
              {
                title: 'Profile',
                icon: 'i-heroicons-solid-user',
                href: '/settings/profile',
              },
              {
                title: 'Account',
                icon: 'i-heroicons-solid-building-office',
                href: '/settings/account',
              },
            ]"
            :key="item.title"
            class="rounded px-4 py-2.5 font-medium text-[#344054]"
            :to="item.href"
          >
            <template #prepend>
              <v-icon
                class="text-[#6C7789]"
                :name="item.icon"
              ></v-icon>
            </template>

            <span class="ml-4">{{ item.title }}</span>
          </v-list-item>

          <v-list-item class="rounded px-4 py-2.5 font-medium text-[#344054]">
            <template #prepend>
              <v-icon
                class="text-[#6C7789]"
                name="i-heroicons-arrow-left-on-rectangle"
              ></v-icon>
            </template>

            <span class="ml-4">Sign Out</span>
          </v-list-item>
        </div>

        <v-divider
          class="mx-4"
          vertical
        />

        <div class="flex-1 space-y-1">
          <v-list-item
            v-for="item in [
              {
                title: 'Billing',
                icon: 'i-heroicons-solid-credit-card',
                href: '/settings/billing',
              },
              {
                title: 'Help',
                icon: 'i-heroicons-solid-question-mark-circle',
                href: '/',
              },
            ]"
            :key="item.title"
            class="rounded px-4 py-2.5 font-medium text-[#344054]"
            :to="item.href"
          >
            <template #prepend>
              <v-icon
                class="text-[#6C7789]"
                :name="item.icon"
              ></v-icon>
            </template>

            <span class="ml-4">{{ item.title }}</span>
          </v-list-item>
        </div>
      </div>
    </div>
  </v-menu>
</template>
