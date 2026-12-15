/** WhatsApp link for the company phone. Digits only; adds 91 for 10-digit Indian numbers. */
export function whatsappUrl(phone: string, message: string) {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 10) digits = `91${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
