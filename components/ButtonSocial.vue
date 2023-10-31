<script setup lang="ts">
import type { PropType } from 'vue';

defineProps({
  type: {
    type: String as PropType<'google' | 'microsoft' | 'github' | 'linkedin'>,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <v-button
    block
    variant="outlined"
    color="light"
  >
    <template #prepend>
      <VProgressCircular
        v-if="loading"
        indeterminate
        size="sm"
        thickness="3"
      />

      <GoogleLogo v-if="type === 'google' && !loading" />

      <MicrosoftLogo v-if="type === 'microsoft' && !loading" />

      <GithubLogo v-if="type === 'github' && !loading" />

      <LinkedInLogo v-if="type === 'linkedin' && !loading" />
    </template>

    <template v-if="type === 'google'">Google</template>

    <template v-if="type === 'microsoft'">Microsoft</template>

    <template v-if="type === 'github'">Github</template>

    <template v-if="type === 'linkedin'">LinkedIn</template>
  </v-button>
</template>

<style></style>
