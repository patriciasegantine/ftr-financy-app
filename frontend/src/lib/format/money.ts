const moneyFormat = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
})

export function formatMoney(amountInCents: number) {
  return moneyFormat.format(amountInCents / 100)
}
