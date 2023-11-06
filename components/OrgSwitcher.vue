<script setup lang="ts">
import type {
  UserOrganizationInvitationResource,
  ClerkPaginatedResponse,
  OrganizationMembershipResource,
} from '@clerk/types';
import { useUser, useClerkProvide, useAuth } from 'vue-clerk';

const auth = useAuth();
function getActiveOrg() {
  if (auth.orgId.value) {
    return orgMemberships.value?.find(
      (org) => org.organization.id === auth.orgId.value
    );
  }
  return null;
}

const activeOrg = computed(() => {
  return getActiveOrg();
});

const { user } = useUser();
const { clerk } = useClerkProvide();

const orgMemberships = ref<OrganizationMembershipResource[]>();
const orgInvites =
  ref<ClerkPaginatedResponse<UserOrganizationInvitationResource>>();

onMounted(async () => {
  await clerk.load();

  orgInvites.value = await user.value?.getOrganizationInvitations();
  orgMemberships.value = await user.value?.getOrganizationMemberships();
});

// Menu
const rootMenu = ref(false);
const switchTeamMenu = ref(true);

function handleRootMenu() {
  rootMenu.value = true;
  switchTeamMenu.value = false;
}
</script>

<template>
  <v-menu
    v-model="switchTeamMenu"
    persistent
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

      <div class="px-4 py-2">
        <ProfileInfoTile
          v-if="!activeOrg && user"
          :user="user"
          active
        />
        <ProfileInfoTile
          v-else-if="activeOrg"
          :org="activeOrg"
          active
        />
      </div>

      <v-divider />

      <div class="space-y-2 px-4 py-2">
        <template
          v-for="org in orgInvites?.data"
          :key="org.id"
        >
          <ProfileInfoTile
            v-if="org.status === 'pending'"
            :org-invite="org"
          />
        </template>

        <template
          v-for="org in orgMemberships"
          :key="org.id"
        >
          <ProfileInfoTile
            v-if="org.id !== activeOrg?.id"
            :org="org"
            show-switch-org-button
          />
        </template>

        <ProfileInfoTile
          v-if="activeOrg && user"
          :user="user"
          show-switch-org-button
        />
      </div>

      <div class="p-4">
        <v-button
          text="New Team"
          prepend-icon="i-heroicons-plus"
          variant="outlined"
          color="light"
          block
        />
        <!-- @click="dialog = true" -->
      </div>
    </div>
  </v-menu>
</template>

<style></style>
