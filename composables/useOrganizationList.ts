import { ref, watchEffect } from 'vue';
import type {
  UserOrganizationInvitationResource,
  OrganizationInvitationResource,
  ClerkPaginatedResponse,
  OrganizationMembershipResource,
} from '@clerk/types';
import { useClerk, useUser, useAuth, useClerkProvide, useSessionList } from 'vue-clerk';

export function useOrganizationList() {
  const { setActive } = useSessionList();
  const { signOut, createOrganization } = useClerk();
  const { user } = useUser();
  const { state } = useClerkProvide();
  const auth = useAuth();

  const activeOrg = ref<OrganizationMembershipResource | null>();
  const orgMemberships = ref<OrganizationMembershipResource[]>();
  const activeOrgMemberships = ref<OrganizationMembershipResource[]>();
  const activeOrgPendingInvites = ref<OrganizationInvitationResource[]>();
  const orgInvites =
    ref<ClerkPaginatedResponse<UserOrganizationInvitationResource>>();



  watchEffect(async () => {
    const [orgInvitesResult, orgMembershipsResult, activeOrgMembershipsResult, activeOrgPendingInvitesResult] = await Promise.all([
      user.value?.getOrganizationInvitations(),
      user.value?.getOrganizationMemberships(),
      state.organization?.getMemberships(),
      state.organization?.getPendingInvitations()
    ]);

    orgInvites.value = orgInvitesResult;
    orgMemberships.value = orgMembershipsResult;
    activeOrgMemberships.value = activeOrgMembershipsResult;
    activeOrgPendingInvites.value = activeOrgPendingInvitesResult;


    if (auth.orgId.value) {
      activeOrg.value = orgMemberships.value?.find(
        (org) => org.organization.id === auth.orgId.value
      );
    } else {
      activeOrg.value = null;
    }

  });

  const setActiveOrg = async (orgId: string | undefined) => {
    return await setActive.value!({
      organization: orgId || null,
    });
  }

  return {
    signOut,
    createOrganization,
    user,
    auth,
    activeOrg,
    orgMemberships,
    orgInvites,
    activeOrgMemberships,
    activeOrgPendingInvites,
    setActiveOrg
  };
}