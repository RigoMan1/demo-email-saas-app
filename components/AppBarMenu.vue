<script setup lang="ts">
import { string } from 'yup';
import { useClerk, useUser, useClerkProvide } from 'vue-clerk';

const { signOut } = useClerk();

const { createOrganization, setActiveOrg } = useClerkStore();
const { isClerkLoaded } = useClerkProvide();

const { activeOrg, orgInvites, orgMemberships, profileInitial } =
  storeToRefs(useClerkStore());

const { user } = useUser();

function handleSignOut() {
  signOut();
  navigateTo('/sign-in');
}

function deleteUser() {
  user?.value?.delete();
  navigateTo('/sign-in');
}

const { dialogs, closeDialog, openDialog, onCloseDialog } = useDialogManager({
  rootMenu: false,
  switchTeamMenu: false,
  newTeam: false,
  confirmDeleteUser: false,
});

// Create New Team
onCloseDialog('newTeam', () => {
  resetField('orgName');
});

const { handleSubmit, resetField } = useForm({
  validationSchema: { orgName: string().required() },
});

const { execute: createNewTeam, pending: createNewTeamLoading } = useAsyncClerk(
  handleSubmit(async ({ orgName }) => {
    const res = await createOrganization({ name: orgName });
    await setActiveOrg(res.id);
    closeDialog('newTeam');
    navigateTo('/settings/account');
  })
);

const emit = defineEmits(['buy-credits']);
</script>

<template>
  <app-bar-mobile-menu @buy-credits="emit('buy-credits')">
    <ProfileInfoTile
      v-if="!activeOrg && user"
      :personal-account="user"
      active
      hide-chip
      clickable
      @click="openDialog('switchTeamMenu')"
    >
      <v-button
        size="xs"
        variant="text"
        color="light"
        class="ml-auto rounded"
      >
        <v-icon name="i-heroicons-chevron-up-down" />
      </v-button>
    </ProfileInfoTile>
    <ProfileInfoTile
      v-else-if="activeOrg"
      :org-active="activeOrg"
      active
      hide-chip
      clickable
      @click="openDialog('switchTeamMenu')"
    >
      <v-icon
        size="base"
        class="!m-0 !p-0"
        name="i-heroicons-chevron-up-down"
      />
    </ProfileInfoTile>
  </app-bar-mobile-menu>

  <dialog-alert
    v-model="dialogs.confirmDeleteUser"
    icon="i-heroicons-exclamation-circle"
    icon-color="error"
    title="Delete User"
    text="Are you sure you want to delete your account?"
    primary-action-text="Delete User"
    primary-action-color="error"
    secondary-action-text="Cancel"
    @click:secondary-action="closeDialog('confirmDeleteUser')"
    @click:primary-action="deleteUser"
  />

  <v-button
    unstyled
    class="ml-5 hidden max-h-[4rem] rounded-full pr-2 text-white md:block"
    @click="openDialog('rootMenu')"
  >
    <v-avatar tag="span">
      <span v-if="isClerkLoaded">{{ profileInitial }}</span>
      <v-icon
        v-else
        size="lg"
        class="text-white opacity-75"
        name="i-heroicons-solid-user-circle"
      />
    </v-avatar>

    <v-icon
      size="sm"
      class="ml-1 text-white"
      name="i-heroicons-chevron-down"
    />
  </v-button>

  <v-menu
    v-model="dialogs.rootMenu"
    content-class="right-8 top-20 origin-top-right w-[250px]"
    attach
  >
    <div class="root-menu">
      <ProfileInfoTile
        v-if="!activeOrg && user"
        :personal-account="user"
        active
        hide-chip
        clickable
        @click="openDialog('switchTeamMenu')"
      >
        <v-button
          size="xs"
          variant="text"
          color="light"
          class="ml-auto rounded"
        >
          <v-icon name="i-heroicons-chevron-up-down" />
        </v-button>
      </ProfileInfoTile>
      <ProfileInfoTile
        v-else-if="activeOrg"
        :org-active="activeOrg"
        active
        hide-chip
        clickable
        @click="openDialog('switchTeamMenu')"
      >
        <v-icon
          size="base"
          class="!m-0 !p-0"
          name="i-heroicons-chevron-up-down"
        />
      </ProfileInfoTile>
      <div v-else>
        <v-text
          variant="subtitle-2"
          class="capitalize !text-[#344054]"
        >
          <pre>
          activeOrg: {{ activeOrg }}
        </pre
          >

          <pre>
          user: {{ user }}
        </pre
          >
        </v-text>
      </div>

      <v-divider />

      <v-list>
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
            {
              title: 'Help',
              icon: 'i-heroicons-solid-question-mark-circle',
              href: '/',
            },
          ]"
          :key="item.title"
          class="px-4 py-2.5 font-medium text-[#344054] first:mt-2.5"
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

        <v-list-item
          class="px-4 py-2.5 font-medium text-[#344054]"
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
          class="mb-2.5 px-4 py-2.5 font-medium text-red-500"
          @click="openDialog('confirmDeleteUser')"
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
    v-model="dialogs.switchTeamMenu"
    :close-on-content-click="false"
    content-class="right-8 top-20 origin-top-right"
    attach
  >
    <TeamSwitcher
      :user="user"
      :org-memberships="orgMemberships"
      :org-invites="orgInvites"
      :active-org="activeOrg"
      @click:header-button="openDialog('rootMenu')"
      @click:new-team="openDialog('newTeam')"
    />
  </v-menu>

  <dialog-card
    v-model="dialogs.newTeam"
    icon="i-heroicons-check-circle"
    title="Create a new team"
  >
    <template #content>
      <form @submit.prevent="createNewTeam">
        <VeeTextField
          label="Company Name"
          placeholder="Enter your company name"
          name="orgName"
        />
      </form>
    </template>

    <template #footer>
      <v-button
        text="Cancel"
        variant="outlined"
        color="light"
        block
        @click="closeDialog('newTeam')"
      />

      <v-button
        text="Create Team"
        :loading="createNewTeamLoading"
        block
        @click="createNewTeam"
      />
    </template>
  </dialog-card>
</template>
