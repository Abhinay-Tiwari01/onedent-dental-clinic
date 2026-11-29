import { MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../../../utils/constants';
import { generateWhatsAppLink } from '../../../utils/whatsapp';

const WhatsAppFAB = () => {
  return (
    <a
      href={generateWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label={`Chat with us on WhatsApp at ${CLINIC_INFO.phone}`}
      title={`Chat with us on WhatsApp at ${CLINIC_INFO.phone}`}
    >
      <MessageCircle size={24} />
      <span className="fab-text">{CLINIC_INFO.phone}</span>
    </a>
  );
};

export default WhatsAppFAB;