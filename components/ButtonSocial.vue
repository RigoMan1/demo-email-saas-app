<script setup lang="ts">
import type { PropType } from 'vue';

defineProps({
  type: {
    type: String as PropType<'google' | 'microsoft' | 'github' | 'linkedin'>,
    required: true,
  },
});
</script>

<template>
  <v-button
    block
    variant="outlined"
    color="light"
  >
    <template v-if="type === 'google'">
      <GoogleLogo />
      Google
    </template>

    <template v-if="type === 'microsoft'">
      <MicrosoftLogo />
      Microsoft
    </template>

    <template v-if="type === 'github'">
      <GithubLogo />
      Github
    </template>

    <template v-if="type === 'linkedin'">
      <LinkedInLogo />
      LinkedIn
    </template>
  </v-button>
</template>

<style></style>
