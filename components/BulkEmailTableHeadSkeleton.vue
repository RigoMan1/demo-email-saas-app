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
        class="h-20 rounded-lg bg-gray-200"
      />
    </v-grid>

    <div class="mt-10 h-5 w-full rounded-full bg-gray-200" />
  </div>
</template>
