import { CLINIC_INFO } from './constants';

export const generateWhatsAppLink = (customMessage = "") => {
  const defaultText = customMessage ||
    `Hello OneDent Dental Clinic, I would like to book a dental appointment. Please share the available appointment slots.`;

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const baseUrl = isMobile ? 'https://wa.me/' : 'https://web.whatsapp.com/send';

  return `${baseUrl}${isMobile ? '' : '?phone='}${CLINIC_INFO.phoneRaw}${isMobile ? '?' : '&'}text=${encodeURIComponent(defaultText)}`;
};

export const openWhatsAppAppointment = (formData) => {
  const text = `Hello OneDent Dental Clinic,\n\nI would like to request a dental appointment.\n\n` +
    `👤 *Name:* ${formData.name}\n` +
    `📞 *Phone:* ${formData.phone}\n` +
    `📅 *Preferred Date:* ${formData.date}\n` +
    `⏰ *Preferred Time:* ${formData.time}\n` +
    `🦷 *Treatment:* ${formData.service}\n` +
    `📝 *Notes:* ${formData.notes || 'None'}\n\n` +
    `Please confirm slot availability. Thank you!`;

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const baseUrl = isMobile ? 'https://wa.me/' : 'https://web.whatsapp.com/send';
  const url = `${baseUrl}${isMobile ? '' : '?phone='}${CLINIC_INFO.phoneRaw}${isMobile ? '?' : '&'}text=${encodeURIComponent(text)}`;

  window.open(url, '_blank');
};
