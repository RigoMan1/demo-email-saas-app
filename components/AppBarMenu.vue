<script setup lang="ts">
import { useClerk, useUser } from 'vue-clerk';

const { signOut } = useClerk();
const { user } = useUser();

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

  return user.value.primaryEmailAddress?.emailAddress[0].toUpperCase() || '';
});

const rootMenu = ref(false);
const switchTeamMenu = ref(false);

function handleRootMenu() {
  rootMenu.value = true;
  switchTeamMenu.value = false;
}

function handleSwitchTeamMenu() {
  rootMenu.value = false;
  switchTeamMenu.value = true;
}

const dialog = ref(false);
</script>

<template>
  <v-dialog
    v-model="dialog"
    class="w-[460px]"
  >
    <div class="mx-auto w-full rounded-lg bg-white shadow-xl">
      <div class="flex items-center justify-between px-6 py-3">
        <v-heading-2>Create a new team</v-heading-2>
        <v-button
          variant="text"
          color="light"
          iscale="2.25rem"
          icon="i-heroicons-x-mark"
          @click="dialog = false"
        />
      </div>

      <v-divider />

      <div class="px-6 py-8">
        <VeeTextField
          label="Company Name"
          placeholder="Enter your company name"
          name="organizationName"
        />
      </div>

      <v-divider />

      <div class="flex space-x-3 p-6">
        <v-button
          text="Cancel"
          variant="outlined"
          color="light"
          block
          @click="dialog = false"
        />

        <v-button
          text="Create Team"
          block
        />
      </div>
    </div>
  </v-dialog>

  <v-button
    unstyled
    class="ml-5 max-h-[4rem] rounded-full pr-2 text-white"
    @click="handleRootMenu"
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

  <v-menu
    v-model="rootMenu"
    :close-on-content-click="false"
    content-class="right-8 top-20 origin-top-right"
  >
    <div class="root-menu">
      <UserInfoTile
        :first-name="
          user?.firstName || user?.primaryEmailAddress?.emailAddress || ''
        "
        :user-initial="userInitial"
      >
        <v-button
          size="xs"
          variant="text"
          color="light"
          class="ml-auto mr-1 rounded"
          @click="handleSwitchTeamMenu"
        >
          <v-icon name="i-heroicons-chevron-up-down" />
        </v-button>
      </UserInfoTile>

      <v-divider />

      <v-list>
        <v-list-item
          v-for="item in [
            { title: 'Profile', icon: 'i-heroicons-solid-user' },
            {
              title: 'Account',
              icon: 'i-heroicons-solid-building-office',
            },
            {
              title: 'Billing',
              icon: 'i-heroicons-solid-credit-card',
            },
            {
              title: 'Help',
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

          <span class="ml-4">Sign Out</span>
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
  </v-menu>

  <v-menu
    v-model="switchTeamMenu"
    :close-on-content-click="false"
    content-class="right-8 top-20 origin-top-right"
  >
    <div class="w-[260px]">
      <div class="p-4">
        <v-button
          variant="outlined"
          color="light"
          scale="2.25rem"
          class="rounded-md"
          @click="handleRootMenu"
        >
          <v-icon
            size="sm"
            name="i-heroicons-chevron-left"
          />
        </v-button>
        <v-heading-3 class="ml-4 inline">Switch Team</v-heading-3>
      </div>

      <v-divider />

      <div class="p-4">
        <UserInfoTile
          :first-name="
            user?.firstName || user?.primaryEmailAddress?.emailAddress || ''
          "
          :user-initial="userInitial"
          active
        />
      </div>

      <v-divider />

      <div class="p-4">
        <v-button
          text="New Team"
          prepend-icon="i-heroicons-plus"
          variant="outlined"
          color="light"
          block
          @click="dialog = true"
        />
      </div>
    </div>
  </v-menu>
</template>

<style></style>
