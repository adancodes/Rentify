// Formats a number as Pakistani Rupees (PKR), e.g. 4500 -> "PKR 4,500"
export function formatPrice(amount) {
  const numericAmount = Number(amount) || 0;
  return `PKR ${numericAmount.toLocaleString("en-PK", {
    maximumFractionDigits: 0,
  })}`;
}
