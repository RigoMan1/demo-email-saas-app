<script setup lang="ts">
import type { SupportedCardType } from '~/stores/useBillingStore';

interface Props {
  type: SupportedCardType;
  size?: 'small' | 'medium';
}

withDefaults(defineProps<Props>(), { size: 'medium' });
</script>

<template>
  <nuxt-img
    :src="`/images/payment-methods/card-${type}.png`"
    alt="Credit Card Icon"
    :class="{
      'h-6 w-6': size === 'small',
      'h-10 w-10': size === 'medium',
    }"
  />
</template>

<style></style>
