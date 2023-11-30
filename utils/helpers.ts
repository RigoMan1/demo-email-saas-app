export function parseNumber(value: string) {
  const parsedValue = Number(value.replace(/,/g, ''));
  return isNaN(parsedValue) ? 0 : parsedValue;
}

export function formatWithCommas(value: string | number) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function removeTrailingZeros(value: string | number) {
  return value.toString().replace(/(\.[0-9]*?)0+$/, '$1').replace(/\.$/, '');
}

export function abbreviateNumber(value: number) {
  let newValue = value;
  const suffixes = ['', 'k', 'm'];
  let suffixNum = 0;
  while (newValue >= 1000) {
    newValue /= 1000;
    suffixNum++;
  }

  return removeTrailingZeros(newValue.toPrecision(3)) + suffixes[suffixNum];
}

export function clampValue(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}