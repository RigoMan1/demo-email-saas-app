<script setup lang="ts">
import { useDisplay } from '~/modules/sui/runtime/composables';

definePageMeta({ middleware: 'settings' });

const { mdAndDown } = useDisplay();

const drawer = ref(true);
</script>

<template>
  <div class="min-h-full bg-[#F4F6F9] pb-16">
    <VNavigationDrawer
      v-model="drawer"
      :temporary="mdAndDown"
      width="220"
      class="bg-[#2D2B32]"
      :scrim="false"
    >
      <div class="flex h-full flex-col gap-2 px-6 py-2 text-[#9C99A4]">
        <!-- header -->
        <div class="flex h-[4rem] items-center px-3">
          <v-avatar
            scale="2rem"
            color="dark"
            icon="i-heroicons-solid-cog-6-tooth"
          />
          <v-heading-3 class="ml-3 text-center text-white">
            Settings
          </v-heading-3>
        </div>
        <v-divider class="-mx-8 !border-[#39363F]" />
        <!-- main -->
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
            {
              title: 'Billing',
              icon: 'i-heroicons-solid-credit-card',
              href: '/settings/billing',
            },
          ]"
          :key="item.title"
          class="rounded-lg px-4 py-3 font-medium"
          :to="item.href"
          active-class="settings-list-item--active"
        >
          <template #prepend>
            <v-icon :name="item.icon"></v-icon>
          </template>

          <span class="ml-4">{{ item.title }}</span>
        </v-list-item>
      </div>
    </VNavigationDrawer>

    <div class="mx-auto max-w-3xl space-y-6 px-4 pt-12">
      <NuxtPage />
    </div>
  </div>
</template>
