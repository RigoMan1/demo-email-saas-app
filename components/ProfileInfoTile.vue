<script setup lang="ts">
import type {
  OrganizationMembershipResource,
  UserResource,
  UserOrganizationInvitationResource,
  OrganizationInvitationResource,
} from '@clerk/types';

import { useSessionList } from 'vue-clerk';

const props = defineProps<{
  user?: UserResource;
  org?: OrganizationMembershipResource;
  member?: OrganizationMembershipResource;
  pendingMember?: OrganizationInvitationResource;
  orgInvite?: UserOrganizationInvitationResource;
  active?: boolean;
  showSwitchOrgButton?: boolean;
}>();

// Display Name

const displayName = computed(() => {
  if (props.user) {
    return (
      props.user?.firstName ||
      props.user?.primaryEmailAddress?.emailAddress.split('@')[0] ||
      ''
    );
  }

  if (props.org) {
    return props.org.organization.name;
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

  if (props.pendingMember) {
    return props.pendingMember.emailAddress.split('@')[0];
  }

  return '';
});

const displayInitial = computed(() => {
  return displayName.value[0].toUpperCase() || '';
});

const role = computed(() => {
  if (props.org) {
    return props.org.role;
  }

  if (props.user) {
    return 'Personal Account';
  }

  if (props.member) {
    return props.member.role;
  }

  if (props.pendingMember) {
    return props.pendingMember.role;
  }
});

const { setActive } = useSessionList();

function switchOrg() {
  if (props.org) {
    setActive.value!({
      organization: props.org.organization.id,
    });
  } else {
    setActive.value!({
      organization: null,
    });
  }
}
</script>

<template>
  <div class="flex w-full items-center px-4 py-3">
    <v-button
      scale="3rem"
      class="!rounded-full"
      variant="tonal"
      unstyled
    >
      <v-avatar
        size="lg"
        variant="tonal"
        :color="active ? 'primary' : 'light'"
      >
        {{ displayInitial }}
      </v-avatar>
    </v-button>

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

    <slot>
      <v-button
        v-if="orgInvite"
        variant="outlined"
        size="xs"
        @click="orgInvite.accept"
      >
        Accept
      </v-button>

      <v-button
        v-if="showSwitchOrgButton"
        variant="text"
        size="xs"
        color="light"
        icon="i-heroicons-arrows-right-left"
        @click="switchOrg"
      />

      <span
        v-if="active"
        class="inline-flex h-5 w-14 items-center justify-center gap-1 rounded bg-violet-200 px-1.5 py-0.5 text-center text-xs font-semibold uppercase text-violet-500"
      >
        active
      </span>
    </slot>
  </div>
</template>
