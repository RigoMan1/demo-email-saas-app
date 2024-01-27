<script setup lang="ts">
import type {
  UserOrganizationInvitationResource,
  ClerkPaginatedResponse,
  OrganizationMembershipResource,
  UserResource,
} from '@clerk/types';
import { useClerkProvide } from 'vue-clerk';
const { state } = useClerkProvide();

defineProps<{
  orgInvites?: ClerkPaginatedResponse<UserOrganizationInvitationResource>;
  activeOrg?: OrganizationMembershipResource | null | undefined;
  user?: UserResource | null | undefined;
}>();

const emit = defineEmits(['click:header-button', 'click:new-team']);
</script>

<template>
  <div class="w-[260px]">
    <div class="flex items-center p-2">
      <v-button
        variant="outlined"
        color="light"
        scale="2.25rem"
        class="rounded-md"
        @click="emit('click:header-button')"
      >
        <v-icon name="i-heroicons-chevron-left" />
      </v-button>

      <v-text
        variant="subtitle-1"
        class="ml-4 inline text-[#101828]"
        >Switch Team</v-text
      >
    </div>

    <v-divider />

    <div>
      <ProfileInfoTile
        v-if="!activeOrg && user"
        :personal-account="user"
        active
      />
      <ProfileInfoTile
        v-else-if="activeOrg"
        :org-active="activeOrg"
        active
      />
    </div>

    <v-divider />

    <div>
      <!-- invites -->
      <template
        v-for="org in orgInvites?.data"
        :key="org.id"
      >
        <ProfileInfoTile
          v-if="org.status === 'pending'"
          :org-invite="org"
        />
      </template>

      <!-- orgs -->
      <template
        v-for="org in state.user?.organizationMemberships"
        :key="org.id"
      >
        <ProfileInfoTile
          v-if="org.id !== activeOrg?.id"
          :org-active="org"
          show-switch-org-button
          clickable
        />
      </template>

      <!-- personal account -->
      <ProfileInfoTile
        v-if="activeOrg && user"
        :personal-account="user"
        show-switch-org-button
        clickable
      />
    </div>

    <div class="p-4">
      <v-button
        text="New Team"
        prepend-icon="i-heroicons-plus"
        variant="outlined"
        color="light"
        block
        @click="emit('click:new-team')"
      />
    </div>
  </div>
</template>
