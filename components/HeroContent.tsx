'use client';

import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';

interface HeroContentProps {
  title: string;
  description: string;
}

export default function HeroContent({ title, description }: HeroContentProps) {
  const { openModal } = useModal();

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4">
      <h1 className="text-5xl md:text-6xl font-bold mb-4">
        {title.includes(' ') ? (
          <>
            {title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="hero-gradient-text">{title.split(' ').slice(-1)[0]}</span>
          </>
        ) : (
          <span className="hero-gradient-text">{title}</span>
        )}
      </h1>
      <p className="text-slate-400 text-xl mb-6">
        {description}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="tel:9499109931" aria-label="Call Royal Appliance Services at (949) 910-9931" className="bg-service-red text-white px-8 py-4 rounded-full text-base font-bold tracking-wide hover:bg-service-darkred transition-all shadow-lg flex items-center justify-center gap-2">
          <Icon icon="solar:phone-calling-bold" width={20} height={20} aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <button onClick={openModal} aria-label="Open booking form to schedule appliance repair service" className="bg-white text-royal-950 px-8 py-4 rounded-full text-base font-bold tracking-wide hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
          <Icon icon="solar:calendar-date-bold" width={20} height={20} className="text-service-red" aria-hidden="true" />
          <span>Book Service</span>
        </button>
      </div>
    </div>
  );
}
