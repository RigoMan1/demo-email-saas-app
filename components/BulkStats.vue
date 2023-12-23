<script setup lang="ts"></script>

<template>
  <bulk-stat-grid />

  <bulk-stat-bar
    class="mt-6"
    :percent-values="[25, 25, 20, 20, 10]"
  />
</template>
