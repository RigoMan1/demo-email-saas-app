<script setup lang="ts"></script>

<template>
  <div class="animate-pulse">
    <v-grid>
      <v-cell
        v-for="i in 6"
        :key="i"
        :span-x="{
          base: 4,
          md: 2,
        }"
        class="h-16 rounded-lg bg-gray-200"
      />
    </v-grid>

    <div class="mt-6  h-4 w-full rounded-full bg-gray-200" />
  </div>
</template>
