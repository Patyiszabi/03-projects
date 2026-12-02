const euroFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'EUR',
})

export function formatPrice(value) {
  return euroFormatter.format(value)
}
