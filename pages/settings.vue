<script setup lang="ts">
import { useDisplay } from '~/modules/sui/runtime/composables';

definePageMeta({ middleware: 'settings' });

const { lgAndUp, mdAndDown } = useDisplay();
const drawer = lgAndUp;
</script>

<template>
  <div class="min-h-full bg-[#F4F6F9] pb-16">
    <v-button
      class="!fixed left-0 top-1/2 -translate-y-1/2 !rounded-l-none !pl-2 !pr-3"
      @click="drawer = !drawer"
    >
      <v-icon
        name="i-heroicons-bars-2"
        color="light"
      />
    </v-button>

    <client-only>
      <v-navigation-drawer
        v-model="drawer"
        :temporary="mdAndDown"
        width="220"
        class="bg-[#2D2B32]"
      >
        <div class="flex h-full flex-col text-[#74717c]">
          <!-- header -->
          <div class="flex items-center px-6 py-4">
            <v-avatar
              color="dark"
              size="xs"
            >
              <v-icon
                name="i-heroicons-solid-cog-6-tooth"
                class="text-[#5E596B]"
              />
            </v-avatar>

            <v-text
              variant="subtitle-1"
              class="ml-2 text-center tracking-wide text-[#E7E4EE]"
            >
              Settings
            </v-text>
          </div>

          <v-divider class="!border-[#39363F]" />
          <!-- main -->
          <v-list class="mt-6 space-y-2 px-6">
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
              :to="item.href"
              class="group rounded p-2 text-sm font-semibold text-[#9C99A4] hover:text-primary-500"
              active-class="settings-list-item--active"
            >
              <template #prepend>
                <v-icon
                  class="text-[#5E596B] group-hover:text-primary-500"
                  :name="item.icon"
                  size="base"
                />
              </template>

              <span class="ml-2">{{ item.title }}</span>
            </v-list-item>
          </v-list>
        </div>
      </v-navigation-drawer>
    </client-only>

    <div class="mx-auto max-w-[695px] space-y-6 px-4 pt-12">
      <nuxt-page />
    </div>
  </div>
</template>
