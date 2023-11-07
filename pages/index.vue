<script setup lang="ts">
import { OrganizationSwitcher } from 'vue-clerk';

definePageMeta({
  middleware: 'auth',
});
</script>

<template>
  <div class="container mt-12 h-[200vh]">
    <OrganizationSwitcher />
  </div>
</template>

<style></style>
