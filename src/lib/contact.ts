// Dados de contato centralizados: altere aqui e o site inteiro acompanha.
export const PHONE_DISPLAY = "(86) 9.9998-5748";
export const PHONE_DIGITS = "5586999985748"; // 55 (Brasil) + DDD + número
export const EMAIL = "gladstonneto@hotmail.com";

const WHATSAPP_MESSAGE =
  "Olá, Gladston! Vim pelo site e gostaria de falar com um especialista.";

export const WHATSAPP_URL = `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;
export const MAILTO_URL = `mailto:${EMAIL}`;
