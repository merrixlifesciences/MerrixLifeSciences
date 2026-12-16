/** WhatsApp link for the company phone. Digits only; adds 91 for 10-digit Indian numbers. */
export function whatsappUrl(phone: string, message: string) {
  // A leading 0 is only for dialling inside India; wa.me needs it removed.
  let digits = phone.replace(/\D/g, "").replace(/^0+/, "");
  if (digits.length === 10) digits = `91${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
