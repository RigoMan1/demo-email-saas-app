export default defineNuxtRouteMiddleware(({ path }) => {
  if (path === '/settings/') {
    return navigateTo('/settings/profile');
  }
});