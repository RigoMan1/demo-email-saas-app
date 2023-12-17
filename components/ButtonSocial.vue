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
    class="space-x-1.5"
  >
    <template #prepend>
      <VProgressCircular
        v-if="loading"
        indeterminate
        size="sm"
        thickness="3"
      />

      <GoogleLogo
        v-if="type === 'google' && !loading"
        class="w-5"
      />

      <MicrosoftLogo
        v-if="type === 'microsoft' && !loading"
        class="w-5"
      />

      <GithubLogo
        v-if="type === 'github' && !loading"
        class="w-5"
      />

      <LinkedInLogo
        v-if="type === 'linkedin' && !loading"
        class="w-5"
      />
    </template>

    <template v-if="type === 'google'">Google</template>

    <template v-if="type === 'microsoft'">Microsoft</template>

    <template v-if="type === 'github'">Github</template>

    <template v-if="type === 'linkedin'">LinkedIn</template>
  </v-button>
</template>

<style></style>
