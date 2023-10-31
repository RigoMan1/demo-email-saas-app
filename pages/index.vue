<script setup lang="ts">
import { useClerk, useUser } from 'vue-clerk';

definePageMeta({
  middleware: 'auth',
});

const { signOut } = useClerk();
const { user } = useUser();
console.log(user.value);
function handleSignOut() {
  signOut();
  navigateTo('/sign-in');
}

function deleteUser() {
  user.value?.delete();
  navigateTo('/sign-in');
}

// user initial
const userInitial = computed(() => {
  if (!user.value) return '';
  const { firstName, lastName } = user.value;
  return `${firstName[0]}${lastName[0]}`;
});
</script>

<template>
  <v-app>
    <VAppBar class="bg-[#252329]">
      <div class="flex h-full items-center justify-between pl-8 pr-2">
        <AppLogo
          light
          purple
        />

        <div class="flex-1" />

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

        <!-- avatar -->
        <v-menu :close-on-content-click="false">
          <template #activator="{ props }">
            <v-button
              unstyled
              class="ml-5 max-h-[4rem] rounded-full pr-2 text-white"
              v-bind="props"
            >
              <v-avatar
                size="lg"
                class="bg-primary-600 !text-white"
              >
                <span class="text-h5">{{ userInitial }}</span>
              </v-avatar>

              <v-icon
                size="xs"
                class="ml-1 text-white"
                name="i-heroicons-chevron-down"
              />
            </v-button>
          </template>
          <template #menu>
            <div class="w-[12.5rem]">
              <div class="flex items-center py-2">
                <v-button
                  scale="3rem"
                  class="mx-3 !rounded-full"
                  variant="tonal"
                >
                  <v-avatar size="xl">
                    {{ userInitial }}
                  </v-avatar>
                </v-button>

                <div>
                  <v-text variant="subtitle-2">
                    {{ user?.firstName }}
                  </v-text>
                  <v-text
                    tag="div"
                    variant="caption"
                    class="text-[#9C99A4]"
                  >
                    Admin
                  </v-text>
                </div>

                <v-button
                  :size="null"
                  variant="text"
                  color="light"
                  class="ml-auto mr-2 rounded"
                >
                  <v-icon name="i-heroicons-chevron-up-down" />
                </v-button>
              </div>

              <v-divider />

              <v-list>
                <v-list-item
                  v-for="item in [
                    { title: 'Profile', icon: 'i-heroicons-solid-user' },
                    {
                      title: 'Settings',
                      icon: 'i-heroicons-solid-question-mark-circle',
                    },
                  ]"
                  :key="item.title"
                  class="px-4 py-3 font-medium text-[#344054]"
                >
                  <template #prepend>
                    <v-icon
                      class="text-[#6C7789]"
                      :name="item.icon"
                    ></v-icon>
                  </template>

                  <span class="ml-4">{{ item.title }}</span>
                </v-list-item>

                <!-- <SignOutButton> -->
                <v-list-item
                  class="my-1 rounded px-4 py-2 font-medium text-[#344054]"
                  @click="handleSignOut"
                >
                  <template #prepend>
                    <v-icon
                      class="text-[#6C7789]"
                      name="i-heroicons-arrow-left-on-rectangle"
                    ></v-icon>
                  </template>

                  <span class="ml-4">Logout</span>
                </v-list-item>

                <v-list-item
                  class="my-1 mt-20 rounded px-4 py-2 font-medium text-red-500"
                  @click="deleteUser"
                >
                  <template #prepend>
                    <v-icon name="i-heroicons-trash"></v-icon>
                  </template>

                  <span class="ml-4">Delete User</span>
                </v-list-item>
              </v-list>
            </div>
          </template>
        </v-menu>
      </div>
    </VAppBar>
  </v-app>
</template>

<style></style>
