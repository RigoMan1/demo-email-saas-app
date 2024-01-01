import { defineStore } from 'pinia';
import { ref } from 'vue';
import type {
  UserOrganizationInvitationResource,
  OrganizationInvitationResource,
  ClerkPaginatedResponse,
  OrganizationMembershipResource,
} from '@clerk/types';
import {
  useClerk,
  useUser,
  useAuth,
  useClerkProvide,
  useSessionList,
} from 'vue-clerk';

export const useClerkStore = defineStore('clerkStore', () => {
  const { setActive } = useSessionList();
  const { createOrganization } = useClerk();
  const { user } = useUser();
  const { isClerkLoaded, state } = useClerkProvide();
  const auth = useAuth();

  const isUserDataStale = ref(true);
  const isOrgDataStale = ref(true);
  const orgMemberships = ref<OrganizationMembershipResource[]>();
  const orgInvites =
    ref<ClerkPaginatedResponse<UserOrganizationInvitationResource>>();
  const activeOrg = ref<OrganizationMembershipResource | null>();
  const activeOrgMemberships = ref<OrganizationMembershipResource[]>();
  const activeOrgPendingInvites = ref<OrganizationInvitationResource[]>();

  watch(
    () => state.user?.updatedAt,
    () => (isUserDataStale.value = true)
  );

  watch(isUserDataStale, (stale) => stale && loadUserOrgData());

  watch(
    () => state.organization?.updatedAt,
    () => (isOrgDataStale.value = true)
  );

  watch(isOrgDataStale, (stale) => stale && loadActiveOrgData());

  function updateActiveOrg() {
    const orgId = auth.orgId.value;
    activeOrg.value =
      orgMemberships.value?.find((org) => org.organization.id === orgId) ||
      null;

    if (activeOrg.value) loadActiveOrgData();
  }

  function setActiveOrg(orgId: string | undefined) {
    return setActive.value!({ organization: orgId || null });
  }

  watch(isClerkLoaded, async (isLoaded) => {
    if (isLoaded) {
      await loadUserOrgData();
      updateActiveOrg();
    }
  });

  watch(auth.orgId, updateActiveOrg);

  async function loadUserOrgData() {
    if (!isUserDataStale.value) return;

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

  async function loadActiveOrgData() {
    if (!isOrgDataStale.value || !activeOrg.value?.organization) return;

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

  const handleFocus = () => {
    isOrgDataStale.value = true;
  };

  onMounted(() => {
    window.addEventListener('focus', handleFocus);
  });

  onUnmounted(() => {
    window.removeEventListener('focus', handleFocus);
  });

  const profileInitial = computed(() => {
    return (
      state.organization?.name[0]?.toUpperCase() ||
      user.value?.primaryEmailAddress?.emailAddress[0]?.toUpperCase() ||
      ''
    );
  });

  return {
    createOrganization,
    auth,
    activeOrg,
    orgMemberships,
    orgInvites,
    activeOrgMemberships,
    activeOrgPendingInvites,
    setActiveOrg,
    profileInitial,
  };
});
