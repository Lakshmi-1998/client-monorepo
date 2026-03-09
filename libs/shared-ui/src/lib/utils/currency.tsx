export const compactInrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  notation: 'compact',
  maximumFractionDigits: 2,
});

export const InrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

export const compactNumberFormatter = new Intl.NumberFormat('en-IN', {
  style: 'decimal',
  notation: 'compact',
  maximumFractionDigits: 2,
});

export const compactNumberTwoDecimalFormatter = new Intl.NumberFormat('en-IN', {
  style: 'decimal',
  notation: 'compact',
  minimumSignificantDigits: 1,
  maximumSignificantDigits: 2,
});

export function CompactCurrecyFormatter(val: number): string {
  const value: number = fixNumberToTwoDecimal(val);
  let formatdValue = '';

  formatdValue = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(value);

  return formatdValue;
}

//

export function fixNumberToTwoDecimal(value: string | number) {
  const decimals = 2;
  return Number(Math.round(Number(value + 'e' + decimals)) + 'e-' + decimals);
}

export function amountToCurrecyFormatter(val: string | number) {
  const value: number = fixNumberToTwoDecimal(val);
  let formatdValue = '';

  formatdValue = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(value);

  return formatdValue;
}

export const customNumberFormatter = (val: number) => {
  let absValue: string | number = Math.abs(val);
  if (absValue >= 10000000) absValue = (absValue / 10000000).toFixed(2) + ' Cr';
  else if (absValue >= 100000) absValue = (absValue / 100000).toFixed(2) + ' L';
  else if (absValue >= 1000) absValue = (absValue / 1000).toFixed(2) + ' K';
  else return `₹${Number(absValue).toFixed(2)}`;

  return val < 0
    ? `₹ - ${amountToCurrecyFormatter(Number(absValue.split(' ')[0]))}`
    : `₹ ${amountToCurrecyFormatter(Number(absValue.split(' ')[0]))} ${
        absValue.split(' ')[1]
      }`;
};

export const nonCurrencyCustomFormatter = (val: number) => {
  let absValue: string | number = Math.abs(val);
  if (absValue >= 10000000) absValue = (absValue / 10000000).toFixed(2) + ' Cr';
  else if (absValue >= 100000) absValue = (absValue / 100000).toFixed(2) + ' L';
  else if (absValue >= 1000) absValue = (absValue / 1000).toFixed(2) + ' K';
  else return `₹${Number(absValue).toFixed(2)}`;
  return val < 0 ? `- ${absValue}` : ` ${absValue}`;
};
