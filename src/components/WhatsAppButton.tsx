import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const WhatsAppButton: React.FC = () => {
  const { t } = useLanguage();
  const phoneDigits = '244944513712';
  const whatsappUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
    'Olá BIOSFERA, gostaria de solicitar informações e proposta de serviços ambientais.'
  )}`;

  return (
    <aside aria-label="Contacto Rápido WhatsApp" className="fixed bottom-6 left-6 z-40 group">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Contactar via WhatsApp +244 944 513 712', 'Contact via WhatsApp +244 944 513 712')}
        className="flex items-center gap-3 px-4 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-[0_8px_25px_rgba(37,211,102,0.4)] transition-all duration-300 transform group-hover:scale-105 min-h-[48px]"
      >
        <span className="w-8 h-8 rounded-full bg-white text-[#25D366] flex items-center justify-center shadow-sm shrink-0">
          <MessageCircle className="w-5 h-5 fill-current" aria-hidden="true" />
        </span>
        <div className="hidden sm:block text-left">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/9k leading-none opacity-90">
            {t('Atendimento WhatsApp', 'WhatsApp Support')}
          </p>
          <p className="text-xs font-bold font-mono tracking-wide mt-0.5">
            +244 944 513 712
          </p>
        </div>
      </a>
    </aside>
  );
};
