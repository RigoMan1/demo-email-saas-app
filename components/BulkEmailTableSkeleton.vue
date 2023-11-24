<script setup lang="ts"></script>

<template>
  <div class="animate-pulse space-y-10">
    <v-grid>
      <v-cell
        v-for="i in 6"
        :key="i"
        span-x="2"
        class="h-16 rounded-lg bg-gray-200"
      />
    </v-grid>

    <div class="h-5 w-full rounded-full bg-gray-200" />

    <v-divider />

    <div class="flex">
      <div class="h-5 w-[20%] rounded-full bg-gray-200" />
      <div class="flex-1" />
      <div class="h-5 w-[13.5%] rounded-full bg-gray-200" />
    </div>

    <div class="h-5 w-full rounded-full bg-gray-200" />

    <div class="space-y-8">
      <div
        v-for="i in 9"
        :key="i"
        class="flex items-center space-x-4"
      >
        <div class="h-5 w-[20%] rounded-full bg-gray-200" />
        <div class="flex-1" />

        <div class="imte flex h-5 w-[13.5%] space-x-2 rounded-full">
          <div class="h-5 w-5 rounded bg-gray-200" />
          <div class="h-5 w-5 rounded bg-gray-200" />
          <div class="h-5 w-5 rounded bg-gray-200" />
        </div>
        <div class="h-5 w-[13.5%] rounded-full bg-gray-200" />
        <div class="h-8 w-8 rounded-full bg-gray-200" />
        <div class="h-5 w-[13.5%] rounded-full bg-gray-200" />
      </div>
    </div>
  </div>
</template>
