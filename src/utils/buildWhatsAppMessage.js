export function buildWhatsAppMessage({ customer, cart, charges = {} }) {
  const lines = [];
  lines.push(`New Food Order – Hotel Navrang`);
  lines.push(`Customer: ${customer.name}`);
  lines.push(`Phone: ${customer.phone}`);
  // lines.push(`Address: ${customer.address || "N/A"}`);
  // lines.push(`Mode: ${customer.fulfillment}`); // Delivery or Pickup
  lines.push(`Payment: ${customer.payment}`);  // COD / UPI
  lines.push("");
  lines.push("Items:");
  cart.items.forEach((it, idx) => {
    const lineTotal = it.price * it.qty;
    lines.push(`${idx + 1}) ${it.name} x${it.qty} — ₹${lineTotal.toFixed(2)}`);
  });
  lines.push("");
  lines.push(`Subtotal: ₹${cart.subtotal.toFixed(2)}`);
  if (charges?.delivery != null && charges.delivery > 0) {
    lines.push(`Delivery: ₹${charges.delivery.toFixed(2)}`);
  } else {
    lines.push(`Delivery: N/A`);
  }
  if (charges?.packaging != null && charges.packaging > 0) {
    lines.push(`Packaging: ₹${charges.packaging.toFixed(2)}`);
  }
  // const grand = cart.subtotal + (charges?.delivery || 0) + (charges?.packaging || 0);
  const grand = cart.subtotal + (charges?.packaging || 0);
  lines.push(`Total: ₹${grand.toFixed(2)}`);
  if (customer.notes && customer.notes.trim()) {
    lines.push("");
    lines.push(`Special Notes: ${customer.notes}`);
  }
  return lines.join("\n");
}

