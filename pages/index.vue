<script setup lang="ts">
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
        <div class="container mt-12"></div>
      </v-main>
    </v-app>
  </div>
</template>

<style></style>
