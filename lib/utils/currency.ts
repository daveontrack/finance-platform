export function getSafeCurrency(currency: string, accountId: string): string {
  const safeCurrency = currency && currency !== "undefined" ? currency : "USD";
  return safeCurrency === "INR" ? "en-IN" : safeCurrency;
}

export function isCurrencyValid(currency: string): boolean {
  return !!currency && currency !== "undefined";
}
