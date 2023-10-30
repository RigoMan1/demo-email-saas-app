<script setup lang="ts">
import { ref, onMounted } from 'vue';
const screenSizes = {
  default: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
};

const currentScreenSize = ref('sm');

function handleWindowResize() {
  const windowWidth = window.innerWidth;

  if (windowWidth >= screenSizes.xl) {
    currentScreenSize.value = 'xl';
  } else if (windowWidth >= screenSizes.lg) {
    currentScreenSize.value = 'lg';
  } else if (windowWidth >= screenSizes.md) {
    currentScreenSize.value = 'md';
  } else if (windowWidth >= screenSizes.sm) {
    currentScreenSize.value = 'sm';
  } else {
    currentScreenSize.value = 'default';
  }
}

onMounted(() => {
  handleWindowResize();
  window.addEventListener('resize', handleWindowResize);
});

const gridOverlay = ref(false);
function toggleGridOverlay() {
  gridOverlay.value = !gridOverlay.value;
}

const gridOverlayWidth = ref(true);
function toggleGridOverlayWidth() {
  gridOverlayWidth.value = !gridOverlayWidth.value;
}

// TODO: integrate layout composable
</script>

<template>
  <dev-only>
    <div
      class="fixed left-0 w-full"
      style="z-index: 2000"
    >
      <!-- controls -->
      <div class="fixed top-0 m-4 w-32">
        <v-grid
          no-gutter
          class="items-center"
        >
          <v-cell>
            <div
              class="h-6 w-6 rounded border bg-slate-500 sm:bg-red-500 md:bg-green-500 lg:bg-blue-500 xl:bg-yellow-500"
            ></div>
            <v-text
              class="text-slate-500 sm:text-red-500 md:text-green-500 lg:text-blue-500 xl:text-yellow-500"
              variant="overline"
            >
              {{ currentScreenSize }}
            </v-text>
          </v-cell>
          <v-cell class="flex space-x-2">
            <!-- grid overlay toggle -->
            <v-button
              variant="text"
              :class="gridOverlay ? 'bg-zinc-500 text-white' : 'bg-zinc-300'"
              class="rounded bg-opacity-90 px-2"
              @click="toggleGridOverlay"
            >
              <v-icon>i-heroicons-view-columns</v-icon>
            </v-button>
            <v-button
              variant="text"
              class="rounded bg-zinc-300 bg-opacity-90 px-2"
              @click="toggleGridOverlayWidth"
            >
              <v-icon v-if="gridOverlayWidth">
                i-heroicons-arrows-pointing-out
              </v-icon>
              <v-icon v-else>i-heroicons-arrows-pointing-in</v-icon>
            </v-button>
          </v-cell>
        </v-grid>
      </div>
      <!-- grid overlay -->
      <div
        v-if="gridOverlay"
        style="pointer-events: none"
        class="fixed top-0 h-screen w-full"
      >
        <v-grid
          class="mx-auto"
          :class="gridOverlayWidth ? 'container' : ''"
        >
          <v-cell
            v-for="i in 12"
            :key="i"
            :span="1"
          >
            <div
              class="h-screen bg-opacity-25"
              :class="gridOverlayWidth ? 'bg-red-500' : 'bg-green-500'"
            ></div>
          </v-cell>
        </v-grid>
      </div>

      <!-- size bar -->
      <div
        style="width: 1920px"
        class="absolute left-0 top-0 h-1.5 w-full"
      >
        <div
          style="width: 1920px"
          class="absolute h-full bg-yellow-500"
        >
          <!--xl-->
        </div>
        <div
          :style="`width: ${screenSizes.xl}px`"
          class="absolute flex h-full justify-end bg-blue-500 text-yellow-500"
        >
          <span class="mt-2 translate-x-[100%]">xl — {{ screenSizes.xl }}</span>
        </div>
        <div
          :style="`width: ${screenSizes.lg}px`"
          class="absolute flex h-full justify-end bg-green-500 text-blue-500"
        >
          <span class="mt-2 translate-x-[100%]"
            >lg — {{ screenSizes.lg }}
          </span>
        </div>
        <div
          :style="`width: ${screenSizes.md}px`"
          class="absolute flex h-full justify-end bg-red-500 text-green-500"
        >
          <span class="mt-2 translate-x-[100%]"
            >md — {{ screenSizes.md }}
          </span>
        </div>
        <div
          :style="`width: ${screenSizes.sm}px`"
          class="absolute flex h-full justify-end bg-slate-500 text-red-500"
        >
          <span class="mt-2 translate-x-[100%]">sm — {{ screenSizes.sm }}</span>
        </div>
      </div>
    </div>
  </dev-only>
</template>

<style></style>
