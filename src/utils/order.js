export function estimateShipping(subtotal) {
  // Tiny demo rule: free shipping above 300, otherwise 12
  return subtotal >= 300 ? 0 : 12;
}

export function estimateTax(subtotal) {
  // Demo tax: 6%
  return Math.round(subtotal * 0.06 * 100) / 100;
}
