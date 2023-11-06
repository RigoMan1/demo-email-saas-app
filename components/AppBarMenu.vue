<script setup lang="ts">
import type {
  UserOrganizationInvitationResource,
  ClerkPaginatedResponse,
  OrganizationMembershipResource,
} from '@clerk/types';
import { useClerk, useUser, useAuth } from 'vue-clerk';

const { signOut } = useClerk();
const { user } = useUser();

const auth = useAuth();

const activeOrg = computed(() => {
  if (auth.orgId.value) {
    return orgMemberships.value?.find(
      (org) => org.organization.id === auth.orgId.value
    );
  }
  return null;
});

const orgMemberships = ref<OrganizationMembershipResource[]>();
const orgInvites =
  ref<ClerkPaginatedResponse<UserOrganizationInvitationResource>>();

watchEffect(async () => {
  orgInvites.value = await user.value?.getOrganizationInvitations();
  orgMemberships.value = await user.value?.getOrganizationMemberships();
});

function handleSignOut() {
  signOut();
  navigateTo('/sign-in');
}

function deleteUser() {
  user.value?.delete();
  navigateTo('/sign-in');
}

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

// Display Name
const displayInitial = computed(() => {
  if (activeOrg.value) {
    return activeOrg.value.organization.name[0].toUpperCase() || '';
  } else if (user.value) {
    return user.value.primaryEmailAddress?.emailAddress[0].toUpperCase() || '';
  }
});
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
    <v-avatar size="lg">
      <span class="text-h5">{{ displayInitial }}</span>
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
      <ProfileInfoTile
        v-if="!activeOrg && user"
        :user="user"
        active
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
      </ProfileInfoTile>
      <ProfileInfoTile
        v-else-if="activeOrg"
        :org="activeOrg"
        active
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
      </ProfileInfoTile>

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
    <OrgSwitcher
      :user="user"
      :org-memberships="orgMemberships"
      :org-invites="orgInvites"
      :active-org="activeOrg"
      @click:header-button="handleRootMenu"
    />
  </v-menu>
</template>

<style></style>
