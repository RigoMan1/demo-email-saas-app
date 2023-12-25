<script setup lang="ts">
defineProps<{
  light?: boolean;
}>();
</script>

<template>
  <div class="space-x-2">
    <v-button
      variant="text"
      color="white"
      class="!rounded-full hover:bg-primary-500"
      :active-class="light ? 'active-appbar-link--light' : 'active-appbar-link'"
      to="/"
    >
      <span class="appbar-link__text font-medium"> Bulk </span>
      <template #prepend>
        <v-avatar
          size="xs"
          class="-ml-1"
          :class="light ? 'text-[#6C7789]' : '!text-[#E7E4EE]'"
          :color="light ? 'light' : 'dark'"
          icon="i-heroicons-envelope"
        />
      </template>
    </v-button>

    <v-button
      variant="text"
      color="white"
      class="!rounded-full hover:bg-primary-500"
      :active-class="light ? 'active-appbar-link--light' : 'active-appbar-link'"
      to="/single"
    >
      <span class="appbar-link__text font-medium"> Single </span>
      <template #prepend>
        <v-avatar
          size="xs"
          class="-ml-1"
          :class="light ? 'text-[#6C7789]' : '!text-[#E7E4EE]'"
          :color="light ? 'light' : 'dark'"
          icon="i-heroicons-at-symbol"
        />
      </template>
    </v-button>

    <v-button
      variant="text"
      color="white"
      class="!rounded-full hover:bg-primary-500"
      :active-class="light ? 'active-appbar-link--light' : 'active-appbar-link'"
      to="/api"
    >
      <span class="appbar-link__text font-medium"> API </span>
      <template #prepend>
        <v-avatar
          size="xs"
          class="-ml-1"
          :class="light ? 'text-[#6C7789]' : '!text-[#E7E4EE]'"
          :color="light ? 'light' : 'dark'"
          icon="i-heroicons-code-bracket"
        />
      </template>
    </v-button>
  </div>
</template>

<style>
.active-appbar-link .v-avatar,
.active-appbar-link--light .v-avatar {
  background-color: theme('colors.primary.600');
  color: #fff;
}

.appbar-link__text {
  @apply text-neutral-400;
}

.active-appbar-link .appbar-link__text {
  color: #e7e4ee;
}

/* light */
.active-appbar-link--light .appbar-link__text {
  @apply text-[#344054];
}
</style>
