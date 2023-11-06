<script setup lang="ts">
import { OrganizationSwitcher } from 'vue-clerk';
definePageMeta({
  middleware: 'auth',
});
</script>

<template>
  <div>
    <EmailVerifyBanner />
    <v-app>
      <AppBar />
      <v-main>
        <div class="container mt-12">
          <OrganizationSwitcher />
        </div>
      </v-main>
    </v-app>
  </div>
</template>

<style></style>
