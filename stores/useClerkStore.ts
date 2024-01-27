import { defineStore } from 'pinia';
import { ref } from 'vue';
import type {
  UserOrganizationInvitationResource,
  OrganizationInvitationResource,
  ClerkPaginatedResponse,
  OrganizationMembershipResource,
} from '@clerk/types';
import {
  useUser,
  useAuth,
  useClerkProvide,
  useSessionList,
  useClerk,
} from 'vue-clerk';

export const useClerkStore = defineStore('clerkStore', () => {
  const { setActive } = useSessionList();
  const { user } = useUser();
  const { isClerkLoaded, state } = useClerkProvide();
  const { createOrganization } = useClerk();
  const auth = useAuth();

  const orgMemberships = ref<OrganizationMembershipResource[]>();
  const orgInvites = ref<ClerkPaginatedResponse<UserOrganizationInvitationResource>>(); // prettier-ignore
  const activeOrg = ref<OrganizationMembershipResource | null>();
  const activeOrgMemberships = ref<OrganizationMembershipResource[]>();
  const activeOrgPendingInvites = ref<OrganizationInvitationResource[]>();

  const isUserDataStale = ref(true);
  const isOrgDataStale = ref(true);

  async function fetchUserOrgData() {
    console.log('👤invoked:fetchUserOrgData');
    if (!isUserDataStale.value) return;
    console.log('👤updating:fetchUserOrgData');
    try {
      const [orgInvitesResult, orgMembershipsResult] = await Promise.all([
        user.value?.getOrganizationInvitations(),
        user.value?.getOrganizationMemberships(),
      ]);

      orgInvites.value = orgInvitesResult;
      orgMemberships.value = orgMembershipsResult;

      isUserDataStale.value = false;
    } catch (error) {
      console.error('Failed to load user organization data:', error);
    }
  }

  async function fetchActiveOrgData() {
    console.log('🏢invoked:fetchActiveOrgData');
    if (!isOrgDataStale.value || !activeOrg.value?.organization) return;
    console.log('🏢updating:fetchActiveOrgData');

    try {
      const [memberships, pendingInvites] = await Promise.all([
        activeOrg.value.organization.getMemberships(),
        activeOrg.value.organization.getPendingInvitations(),
      ]);

      activeOrgMemberships.value = memberships;
      activeOrgPendingInvites.value = pendingInvites;

      isOrgDataStale.value = false;
    } catch (error) {
      console.error('Failed to load active organization data:', error);
    }
  }

  function setActiveOrg(orgId: string | undefined) {
    console.log('invoked:setActiveOrg');
    return setActive.value!({ organization: orgId || null });
  }

  function updateActiveOrg() {
    console.log('invoked:updateActiveOrg');
    const orgId = auth.orgId.value;
    activeOrg.value =
      orgMemberships.value?.find((org) => org.organization.id === orgId) ||
      null;

    if (activeOrg.value) fetchActiveOrgData();
  }

  async function createOrg(name: string) {
    try {
      const newOrg = await createOrganization({ name });
      console.log('Organization created:', newOrg);
      setActiveOrg(newOrg.id);
    } catch (error) {
      console.error('Failed to create organization:', error);
    }
  }

  // watch:initial load
  watch(
    isClerkLoaded,
    async (isLoaded, prevIsLoaded) => {
      if (isLoaded && !prevIsLoaded) {
        await fetchUserOrgData();
        updateActiveOrg();
      }
    },
    { immediate: true }
  );

  function resetUserStale() {
    console.log('🔁user data: reset flag');
    isUserDataStale.value = true;
  }

  function resetOrgStale() {
    console.log('🔁org data: reset flag');
    isOrgDataStale.value = true;
  }
  // watch:change active org
  watch(auth.orgId, updateActiveOrg);
  // watch:reset stale flags when data is updated
  watch(() => state.user?.updatedAt, resetUserStale);
  watch(() => state.organization?.updatedAt, resetOrgStale);
  // watch:update data when stale
  watch(isUserDataStale, (stale) => stale && fetchUserOrgData());
  watch(isOrgDataStale, (stale) => stale && fetchActiveOrgData());

  return {
    auth,
    activeOrg,
    orgMemberships,
    orgInvites,
    activeOrgMemberships,
    activeOrgPendingInvites,
    setActiveOrg,
    fetchUserOrgData,
    createOrg,
  };
});
