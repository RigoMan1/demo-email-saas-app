<script setup lang="ts">
const { dialogs, openDialog } = useDialogManager({
  apiKeyManager: false,
});
</script>

<template>
  <div class="container pt-10">
    <cta-card
      title="Email Verification API"
      button-text="Get Started"
      @click-button="openDialog('apiKeyManager')"
    >
      Detect bad email addresses through your own websites and applications with
      our highly accurate and easy-to-integrate JSON-based API.
    </cta-card>

    <dialog-api-key v-model="dialogs.apiKeyManager" />
  </div>
</template>

<style></style>
