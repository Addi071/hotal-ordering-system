import { brandConfig } from './brandConfig';

export function openWhatsApp(message, phone = brandConfig.whatsapp) {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

