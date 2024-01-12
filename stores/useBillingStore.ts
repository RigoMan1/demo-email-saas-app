import { defineStore } from 'pinia';

export type SupportedCardType =
  | 'amex'
  | 'visa'
  | 'mastercard'
  | 'discover'
  | 'jcb'
  | 'cb';

interface PaymentMethod {
  id: string;
  cardType: SupportedCardType;
  label: string;
  number: string;
  expiry: string;
  default: boolean;
}

export const useBillingStore = defineStore('billing', () => {
  const paymentMethods = reactive<PaymentMethod[]>([
    {
      id: '1',
      cardType: 'mastercard',
      label: 'Master Card',
      number: '1200',
      expiry: '12/2026',
      default: true,
    },
    {
      id: '2',
      cardType: 'visa',
      label: 'Visa',
      number: '1201',
      expiry: '12/2026',
      default: false,
    },
    {
      id: '3',
      cardType: 'discover',
      label: 'Discover',
      number: '1202',
      expiry: '12/2026',
      default: false,
    },
    {
      id: '4',
      cardType: 'amex',
      label: 'American Express',
      number: '1203',
      expiry: '12/2026',
      default: false,
    },
  ]);

  const selectedPaymentMethod = ref(paymentMethods[0]);

  const addPaymentMethod = (paymentMethod: PaymentMethod) => {
    paymentMethods.push(paymentMethod);
  };

  return {
    paymentMethods,
    selectedPaymentMethod,
    addPaymentMethod,
  };
});
