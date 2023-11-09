import { computed, ref, watchEffect } from 'vue';
import type {
  UserOrganizationInvitationResource,
  OrganizationInvitationResource,
  ClerkPaginatedResponse,
  OrganizationMembershipResource,
} from '@clerk/types';
import { useClerk, useUser, useAuth } from 'vue-clerk';

export function useOrganizationList() {
  const { signOut, createOrganization } = useClerk();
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
  const activeOrgMemberships = ref<OrganizationMembershipResource[]>();
  const activeOrgPendingInvites = ref<OrganizationInvitationResource[]>();
  const orgInvites =
    ref<ClerkPaginatedResponse<UserOrganizationInvitationResource>>();

  watchEffect(async () => {
    orgInvites.value = await user.value?.getOrganizationInvitations();
    orgMemberships.value = await user.value?.getOrganizationMemberships();
    activeOrgMemberships.value = await activeOrg.value?.organization.getMemberships()
    activeOrgPendingInvites.value = await activeOrg?.value?.organization.getPendingInvitations();
  });

  return {
    signOut,
    createOrganization,
    user,
    auth,
    activeOrg,
    orgMemberships,
    orgInvites,
    activeOrgMemberships,
    activeOrgPendingInvites
  };
}