export const DELIVERY_FEES = {
  douala: 1500,
  yaounde: 2000,
  autres: 3000,
};

export const DELIVERY_ZONES = [
  { value: 'douala', label: 'Douala' },
  { value: 'yaounde', label: 'Yaounde' },
  { value: 'autres', label: 'Autres' },
];

export const PAYMENT_METHODS = {
  CASH: 'cash_on_delivery',
  MOBILE_MONEY: 'mobile_money',
};

export const ORDER_STATUSES = [
  { value: 'en_attente', label: 'En attente' },
  { value: 'confirmee', label: 'Confirmee' },
  { value: 'expediee', label: 'Expediee' },
  { value: 'livree', label: 'Livree' },
  { value: 'annulee', label: 'Annulee' },
];

export const ORDER_STATUS_OPTIONS = ORDER_STATUSES.map((item) => item.value);
export const ORDER_STATUS_LABELS = ORDER_STATUSES.reduce((acc, item) => {
  acc[item.value] = item.label;
  return acc;
}, {});

export const DELIVERY_ZONE_LABELS = DELIVERY_ZONES.reduce((acc, item) => {
  acc[item.value] = item.label;
  return acc;
}, {});

export const CATEGORIES = [
  { value: 'telephones', label: 'Telephones' },
  { value: 'audio', label: 'Audio' },
  { value: 'mode', label: 'Mode' },
  { value: 'accessoires', label: 'Accessoires' },
  { value: 'wearables', label: 'Wearables' },
];
