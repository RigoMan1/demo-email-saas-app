<script setup lang="ts">
defineProps<{
  socialLoading: string;
}>();

const emit = defineEmits([
  'click:google',
  'click:microsoft',
  'click:github',
  'click:linkedin',
]);
</script>

<template>
  <v-grid
    no-gutters
    class="mt-10 gap-4"
  >
    <v-cell span-x="6">
      <button-social
        type="google"
        :loading="socialLoading === 'oauth_google'"
        @click="emit('click:google')"
      />
    </v-cell>
    <v-cell span-x="6">
      <button-social
        type="microsoft"
        :loading="socialLoading === 'oauth_microsoft'"
        @click="emit('click:microsoft')"
      />
    </v-cell>
    <v-cell span-x="6">
      <button-social
        type="github"
        :loading="socialLoading === 'oauth_github'"
        @click="emit('click:github')"
      />
    </v-cell>
    <v-cell span-x="6">
      <button-social
        type="linkedin"
        :loading="socialLoading === 'oauth_linkedin_oidc'"
        @click="emit('click:linkedin')"
      />
    </v-cell>
  </v-grid>
</template>
