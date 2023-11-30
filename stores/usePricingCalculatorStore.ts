import { reactive } from 'vue';
import {
  clampValue,
  formatWithCommas
} from '@/utils';

export interface PricingData {
  min: number;
  max: number;
  discount: number;
  presetAmounts: number[];
  priceTiers: { qty: number; price: number }[];
}

export interface FormData {
  creditAmount: number;
  creditAmountClamped: number;
}

export const pricingData: PricingData = {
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


interface PricingCalculatorState {
  formData: FormData;
}

const state = reactive<PricingCalculatorState>({
  formData: {
    creditAmount: 5000,
    creditAmountClamped: 5000,
  },
});

function selectAmount(amount: number) {
  state.formData.creditAmount = amount;
}

watch(
  () => state.formData.creditAmount,
  (value) => {
    const clamppedValue = clampValue(value, pricingData.min, pricingData.max);
    state.formData.creditAmountClamped = clamppedValue;
  }
);

const customUserAmount = computed({
  get: () => formatWithCommas(state.formData.creditAmount.toString()),
  set: (value: string) => {
    state.formData.creditAmount = parseNumber(value) || 0;
  },
});

// results
const activePrice = computed(() => {
  const { priceTiers } = pricingData;
  const { creditAmountClamped } = state.formData;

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
  Math.round(state.formData.creditAmountClamped * activePrice.value!)
);

const monthlyTotal = computed(() =>
  Math.round(baseTotal.value * pricingData.discount)
);

const savings = computed(() => {
  const priceDiff = baseTotal.value - monthlyTotal.value;
  return formatWithCommas(Math.round(priceDiff));
});

const maxAmountExceeded = computed(() => state.formData.creditAmount > pricingData.max);

export default function usePricingCalculatorStore() {
  return {
    state,
    pricingData,
    selectAmount,
    customUserAmount,
    baseTotal,
    savings,
    monthlyTotal,
    activePrice,
    maxAmountExceeded
  };
}
