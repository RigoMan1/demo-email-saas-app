import { defineStore } from 'pinia';
import { computed, ref, watch } from 'vue';
import { clampValue, formatWithCommas } from '@/utils';

export const usePricingCalculatorStore = defineStore(
  'pricingCalculator',
  () => {
    const pricingData = {
      min: 1000,
      max: 25000000,
      discount: 0.85,
      presetAmounts: [
        5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000, 2500000,
      ],
      priceTiers: [
        { qty: 1000, price: 0.00295 },
        { qty: 5000, price: 0.00119 },
        { qty: 10000, price: 0.000995 },
        { qty: 25000, price: 0.000958 },
        { qty: 50000, price: 0.000899 },
        { qty: 100000, price: 0.00075 },
        { qty: 250000, price: 0.0006 },
        { qty: 500000, price: 0.00056 },
        { qty: 750000, price: 0.000467 },
        { qty: 1000000, price: 0.00041 },
        { qty: 2500000, price: 0.000276 },
        { qty: 5000000, price: 0.0002 },
        { qty: 10000000, price: 0.000178 },
        { qty: 25000000, price: 0.000132 },
      ],
    };

    const formData = ref({
      creditAmount: 5000,
      creditAmountClamped: 5000,
    });

    function selectAmount(amount: number) {
      formData.value.creditAmount = amount;
    }

    watch(
      () => formData.value.creditAmount,
      (value) => {
        const clampedValue = clampValue(
          value,
          pricingData.min,
          pricingData.max
        );
        formData.value.creditAmountClamped = clampedValue;
      }
    );

    const customUserAmount = computed({
      get: () => formatWithCommas(formData.value.creditAmount.toString()),
      set: (value) => {
        formData.value.creditAmount = parseNumber(value) || 0;
      },
    });

    // results
    const activePrice = computed(() => {
      const { priceTiers } = pricingData;
      const { creditAmountClamped } = formData.value;

      for (let i = 0; i < priceTiers.length; i++) {
        const currentTier = priceTiers[i];
        const nextTier = priceTiers[i + 1];

        if (
          creditAmountClamped >= currentTier.qty &&
          (!nextTier || creditAmountClamped < nextTier.qty)
        ) {
          return currentTier.price;
        }
      }

      return null;
    });

    const baseTotal = computed(() =>
      Math.round(formData.value.creditAmountClamped * activePrice.value!)
    );

    const monthlyTotal = computed(() =>
      Math.round(baseTotal.value * pricingData.discount)
    );

    const savings = computed(() => {
      const priceDiff = baseTotal.value - monthlyTotal.value;
      return formatWithCommas(Math.round(priceDiff));
    });

    const maxAmountExceeded = computed(
      () => formData.value.creditAmount > pricingData.max
    );

    const isSelectedAmount = computed(
      () => (amount: number) => amount === formData.value.creditAmount
    );

    return {
      pricingData,
      formData,
      selectAmount,
      customUserAmount,
      baseTotal,
      savings,
      monthlyTotal,
      activePrice,
      maxAmountExceeded,
      isSelectedAmount,
    };
  }
);
