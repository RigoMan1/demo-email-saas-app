<script setup lang="ts"></script>

<template>
  <div class="animate-pulse">
    <v-divider class="mt-12" />

    <div class="mt-9 flex">
      <div class="h-5 w-[8%] rounded-full bg-gray-200" />
      <div class="flex-1" />
      <div class="h-5 w-[16%] rounded-full bg-gray-200" />
    </div>

    <div class="mt-10 h-5 w-full rounded-full bg-gray-200" />

    <div class="mt-8 space-y-9">
      <div
        v-for="i in 9"
        :key="i"
        class="flex items-center space-x-4"
      >
        <div class="h-[14px] w-[20%] rounded-full bg-gray-200" />
        <div class="flex-1" />

        <div class="imte flex h-5 w-[13.5%] space-x-2 rounded-full">
          <span class="h-5 w-5 rounded bg-gray-200" />
          <span class="h-5 w-5 rounded bg-gray-200" />
          <span class="h-5 w-5 rounded bg-gray-200" />
        </div>

        <div class="h-5 w-[13.5%] rounded-full bg-gray-200" />
        <div class="h-8 w-8 rounded-full bg-gray-200" />
        <div class="h-5 w-[13.5%] rounded-full bg-gray-200" />
      </div>
    </div>
  </div>
</template>
