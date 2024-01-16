<script setup lang="ts">
defineProps<{
  light?: boolean;
}>();
</script>

<template>
  <div
    class="space-x-2"
    :class="{ 'appbar--light': light }"
  >
    <v-button
      variant="text"
      :color="null"
      class="appbar-link"
      active-class="appbar-link--active"
      to="/"
    >
      <span class="appbar-link__text"> Bulk </span>
      <template #prepend>
        <v-avatar
          size="xs"
          class="-ml-1"
          :class="light ? 'text-[#6C7789]' : '!text-[#9C99A4]'"
          :color="light ? 'light' : 'dark'"
          icon="i-heroicons-envelope"
        />
      </template>
    </v-button>

    <v-button
      variant="text"
      :color="null"
      class="appbar-link"
      active-class="appbar-link--active"
      to="/single"
    >
      <span class="appbar-link__text"> Single </span>
      <template #prepend>
        <v-avatar
          size="xs"
          class="-ml-1"
          :class="light ? 'text-[#6C7789]' : '!text-[#9C99A4]'"
          :color="light ? 'light' : 'dark'"
          icon="i-heroicons-at-symbol"
        />
      </template>
    </v-button>

    <v-button
      variant="text"
      :color="null"
      class="appbar-link"
      active-class="appbar-link--active"
      to="/api"
    >
      <span class="appbar-link__text"> API </span>
      <template #prepend>
        <v-avatar
          size="xs"
          class="-ml-1"
          :class="light ? 'text-[#6C7789]' : '!text-[#9C99A4]'"
          :color="light ? 'light' : 'dark'"
          icon="i-heroicons-code-bracket"
        />
      </template>
    </v-button>
  </div>
</template>

<style>
.appbar-link__text {
  @apply font-medium text-neutral-400;
}

.appbar-link--active .appbar-link__text {
  @apply text-[#e7e4ee];
}

.appbar-link--active .v-avatar {
  @apply bg-primary-600 !text-[#e7e4ee];
}

/* light */
.appbar--light .appbar-link__text {
  @apply text-[#6C7789];
}

.appbar--light .appbar-link--active .appbar-link__text {
  @apply text-[#344054];
}

.appbar--light .appbar-link--active .v-avatar {
  @apply bg-primary-600 !text-[#e7e4ee];
}

.appbar-link {
  @apply rounded-full hover:bg-[#39363F]/100;
  @apply rounded-full;
}

.appbar-link .v-avatar {
  @apply transition-colors duration-200;
}

.appbar-link:hover:not(.appbar-link--active) .v-avatar {
  @apply bg-[#524C5D];
}
</style>
