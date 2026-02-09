'use client';

import { Icon } from '@iconify/react';
import Link from 'next/link';
import { useModal } from '@/context/ModalContext';

const SERVICE_CARDS = [
  { href: '/refrigerator', icon: 'solar:fridge-linear', title: 'Refrigeration', description: 'Sealed systems, compressors, cooling diagnostics' },
  { href: '/washer', icon: 'solar:washing-machine-linear', title: 'Washer Repair', description: 'Drive motor, control board, drum repairs' },
  { href: '/dryer', icon: 'solar:wind-linear', title: 'Dryers', description: 'Heating elements & thermal fuse' },
  { href: '/oven', icon: 'solar:chef-hat-linear', title: 'Ranges & Ovens', description: 'Gas valves, temperature calibration' },
  { href: '/dishwasher', icon: 'solar:bath-linear', title: 'Dishwashers', description: 'Drain pumps, solenoids, leak fixing' },
  { href: '/microwave', icon: 'mdi:microwave', title: 'Microwaves', description: 'Magnetron, turntable & controls' },
  { href: '/wine-cellar', icon: 'mdi:glass-wine', title: 'Wine Cellars', description: 'Cooling & humidity control' },
  { href: '/garbage-disposal', icon: 'mdi:trash-can-outline', title: 'Garbage Disposal', description: 'Motor, blades, reset & installation' },
] as const;

export default function Services() {
  const { openModal } = useModal();
  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-royal-950 text-2xl md:text-3xl font-bold tracking-tight mb-1">Core Expertise</h2>
          <p className="text-slate-500 text-sm font-medium">Factory-standard diagnostics and{'\u00A0'}repair for all major brands.</p>
        </div>

        {/* Structured grid: 4 cols desktop, 2 tablet, 1 mobile — all cards equal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
          {SERVICE_CARDS.map(({ href, icon, title, description }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col rounded-xl bg-white border border-slate-200 p-5 hover:border-service-red/40 hover:shadow-md transition-colors duration-200 touch-manipulation"
            >
              <div className="w-11 h-11 rounded-lg bg-royal-50 flex items-center justify-center text-royal-950 mb-4 group-hover:bg-service-red group-hover:text-white transition-colors">
                <Icon icon={icon} width={24} height={24} aria-hidden="true" />
              </div>
              <h3 className="text-royal-950 font-bold text-base mb-1">{title}</h3>
              <p className="text-slate-500 text-xs font-medium leading-snug mb-3 flex-1">{description}</p>
              <span className="text-service-red text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1">
                View Details
                <Icon icon="solar:arrow-right-linear" width={14} height={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        {/* CTA — opens booking modal */}
        <div className="mt-6">
          <button
            type="button"
            onClick={openModal}
            aria-label="Open booking form to schedule same-day appliance repair service"
            className="w-full flex items-center justify-between gap-4 rounded-xl bg-service-red px-6 py-4 text-white font-semibold hover:bg-red-600 transition-colors shadow-lg shadow-service-red/20 touch-manipulation"
          >
            <span>Same-day slots — schedule your repair</span>
            <span className="shrink-0 inline-flex items-center gap-2">
              Schedule Now
              <Icon icon="solar:calendar-add-bold" width={20} height={20} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
