<script setup lang="ts">
import { usePricingCalculatorStore } from '@/stores/usePricingCalculatorStore';
import { storeToRefs } from 'pinia';

const { activePrice, baseTotal, monthlyTotal, savings, maxAmountExceeded } =
  storeToRefs(usePricingCalculatorStore());

const monthly = ref(false);

const emit = defineEmits(['checkOut', 'subscribe']);

function handleNext() {
  monthly.value ? emit('subscribe') : emit('checkOut');
}
</script>

<template>
  <div class="flex h-full flex-col items-center justify-center">
    <div class="flex items-center space-x-4">
      <v-text
        tag="label"
        for="pricingSwitch"
        class="whitespace-nowrap font-normal text-[#101828]"
        variant="subtitle-1"
        :class="{ 'opacity-50': monthly }"
      >
        <span class="hidden sm:inline-block">Pay-as-you-go</span>
        <span class="inline-block sm:hidden">One-time</span>
      </v-text>
      <v-switch
        id="pricingSwitch"
        v-model="monthly"
      />
      <v-text
        tag="label"
        for="pricingSwitch"
        class="text-[#101828]"
        variant="subtitle-1"
        :class="{
          'opacity-50': !monthly,
        }"
      >
        Subscribe
      </v-text>
    </div>

    <div
      v-if="maxAmountExceeded"
      class="mb-2 mt-10 w-full rounded-xl border p-4 text-center"
    >
      <v-text variant="body-2">
        <span class="whitespace-nowrap">Need more than 25M credits?</span>
        <br />
        <nuxt-link
          class="mt-1 inline-block text-primary-600 underline"
          to="/contact"
        >
          Contact us
        </nuxt-link>
      </v-text>
    </div>

    <template v-else>
      <TransitionGroup
        tag="div"
        name="anim"
        class="outer-container relative flex flex-col items-center justify-center"
      >
        <div
          :key="1"
          class="flex flex-col items-start"
        >
          <div class="payg-price relative flex items-center">
            <span
              class="animate overflow-hidden text-center font-bold text-[#101828]"
              :class="{
                'discount text-[1.50rem]': monthly,
                'text-[2.5rem]': !monthly,
              }"
            >
              ${{ baseTotal }}
            </span>

            <Transition name="anim-fir">
              <v-chip
                v-if="monthly"
                class="bg-primary-500 text-primary-400 absolute ml-[125%] inline-block whitespace-nowrap rounded bg-opacity-25 px-2 !text-[.75rem] text-sm font-medium"
                :text="`Save $${savings}`"
                color="success"
                label
                size="sm"
              />
            </Transition>
          </div>

          <div
            v-if="monthly"
            class="monthly-price flex items-center space-x-2 leading-tight"
          >
            <span
              class="relative select-none text-center font-bold text-[#101828]"
            >
              ${{ monthlyTotal }}
            </span>
            <v-text
              tag="span"
              class="ml-2 inline-block"
            >
              /month
            </v-text>
          </div>
        </div>
      </TransitionGroup>

      <div class="text-center">
        <v-divider
          class="mx-auto mb-4 w-12"
          thickness="3"
        />

        <div class="text-2xl font-semibold">${{ activePrice || 0 }}</div>

        <v-text variant="caption"> cost per credit </v-text>
      </div>
    </template>

    <v-button
      class="mt-8 w-full max-w-[20rem]"
      variant="filled"
      size="xl"
      text="Next"
      append-icon="i-heroicons-arrow-right"
      @click="handleNext"
    />
  </div>
</template>

<style>
.discount {
  @apply text-[#848C8E];
}
.discount::after {
  content: '';
  display: block;
  position: absolute;

  transform: rotate(30deg);

  width: 90%;
  height: 5px;

  top: 40%;
  left: 12.5%;

  border-radius: 1.125rem;
  border: 1px solid #161e23;
  background: #ff7070;

  flex-shrink: 1;
}

.animate {
  @apply transition-all duration-200;
}
.outer-container {
  @apply h-[7rem] w-full rounded;
}

.monthly-price {
  @apply select-none text-center text-[2rem] font-bold;
}

.payg-price {
  @apply text-center font-bold;
}

/* pricing animations */
:root {
  --anim-duration: 0.3s;
  --anim-ease: cubic-bezier(0.55, 0, 0.1, 1);
}

.anim-move,
.anim-enter-active,
.anim-leave-active {
  transition-property: transform;
  transition: var(--anim-duration) var(--anim-ease);
}

/* fade-in-right */

.anim-fir-move,
.anim-fir-enter-active {
  transition: all var(--anim-duration) var(--anim-ease) 0.1s;
}

.anim-fir-leave-active {
  transition: all var(--anim-duration) var(--anim-ease);
}

.anim-fir-enter-from,
.anim-fir-leave-to {
  opacity: 0;
  transform: translateX(-32px);
}

.anim-fir-leave-active {
  @apply absolute bottom-[5px] pl-2;
}
</style>
