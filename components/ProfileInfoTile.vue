<script setup lang="ts">
import type { Color } from '@/modules/sui/runtime/composables/color';
import { Ripple as vRipple } from '@/modules/sui/runtime/directives/ripple';

import type {
  OrganizationMembershipResource,
  UserResource,
  UserOrganizationInvitationResource,
  OrganizationInvitationResource,
} from '@clerk/types';

const props = defineProps<{
  personalAccount?: UserResource;

  orgActive?: OrganizationMembershipResource;
  orgInvite?: UserOrganizationInvitationResource;

  member?: OrganizationMembershipResource;
  memberPending?: OrganizationInvitationResource;

  active?: boolean;
  showSwitchOrgButton?: boolean;
  hideChip?: boolean;
  clickable?: boolean;
}>();

const { setActiveOrg } = useOrganizationList();

const { execute: switchOrg, pending: switchOrgLoading } = useAsyncClerk(
  async () => {
    await setActiveOrg(props.orgActive?.organization.id);
  }
);

const { execute: acceptInvite, pending: acceptInviteLoading } = useAsyncClerk(
  async () => {
    await props.orgInvite?.accept();
  }
);

// Display Name

const displayName = computed(() => {
  if (props.personalAccount) {
    return (
      props.personalAccount?.firstName ||
      props.personalAccount?.primaryEmailAddress?.emailAddress.split('@')[0] ||
      ''
    );
  }

  if (props.orgActive) {
    return props.orgActive.organization.name;
  }

  if (props.orgInvite) {
    return props.orgInvite.publicOrganizationData.name;
  }

  if (props.member) {
    return (
      props.member.publicUserData.firstName ||
      props.member.publicUserData.identifier.split('@')[0]
    );
  }

  if (props.memberPending) {
    return props.memberPending.emailAddress.split('@')[0];
  }

  return '';
});

const displayInitial = computed(() => {
  return displayName.value[0].toUpperCase() || '';
});

const role = computed(() => {
  if (props.orgActive) {
    return props.orgActive.role;
  }

  if (props.personalAccount) {
    return 'Personal Account';
  }

  if (props.member) {
    return props.member.role;
  }

  if (props.memberPending) {
    return props.memberPending.role;
  }
});

const chipColor = computed<Color>(() => {
  if (props.hideChip) return 'primary';

  if (props.memberPending) {
    return 'light';
  }

  if (role.value === 'basic_member') {
    return 'info';
  }

  return 'primary';
});

const chipText = computed(() => {
  if (props.hideChip) return;

  if (props.active) {
    return 'Active';
  }

  if (props.memberPending) {
    return 'Invite Sent';
  }

  if (props.member && role.value === 'admin') {
    return 'Admin';
  }

  if (props.member && role.value === 'basic_member') {
    return 'Member';
  }
});

function handleClick() {
  if (!props.clickable) return;

  if (props.showSwitchOrgButton) {
    switchOrg();
  }
}
</script>

<template>
  <div
    v-ripple="clickable"
    class="m-1 flex items-center rounded-lg py-3 pl-1.5 pr-2"
    :class="{ 'cursor-pointer hover:bg-gray-100': clickable }"
    @click="handleClick"
  >
    <v-avatar
      size="sm"
      variant="tonal"
      :color="active ? 'primary' : 'light'"
    >
      {{ displayInitial }}
    </v-avatar>

    <div class="ml-3">
      <v-text
        variant="subtitle-2"
        class="capitalize !text-[#344054]"
      >
        {{ displayName }}
      </v-text>
      <v-text
        tag="div"
        variant="caption"
        class="capitalize text-[#9C99A4]"
      >
        {{ role }}
      </v-text>
    </div>

    <div class="flex-1" />

    <div class="inline-flex items-center space-x-4">
      <v-chip
        v-if="chipText && !hideChip"
        :color="chipColor"
        :text="chipText"
        size="sm"
        label
      />

      <slot>
        <v-button
          v-if="orgInvite"
          size="sm"
          variant="outlined"
          :loading="acceptInviteLoading"
          @click="acceptInvite"
        >
          Accept
        </v-button>

        <v-button
          v-if="showSwitchOrgButton"
          variant="text"
          color="light"
          icon
          :loading="switchOrgLoading"
        >
          <template #icon>
            <v-icon
              name="i-heroicons-arrows-right-left"
              class="text-[#8B929C]"
            />
          </template>
        </v-button>
      </slot>
    </div>
  </div>
</template>
