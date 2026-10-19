export const formatPrice = (
  value: number,
  currency: string,
): string => {
  const safeCurrency = currency && currency !== "undefined" ? currency : "USD";
  const locale = safeCurrency === "INR" ? "en-IN" : undefined;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: safeCurrency,
    maximumFractionDigits: 0,
  }).format(value);
};
