'use client';

import { Icon } from '@iconify/react';
import { BUSINESS } from '@/lib/structured-data';

export default function ContactInfo({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section id="contact" className="py-12 sm:py-16 px-4 bg-gradient-to-br from-royal-50 via-white to-slate-50 relative overflow-hidden">
        <div className="max-w-lg mx-auto relative z-10">
          <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-lg p-6 sm:p-8">
            <div className="text-center mb-8">
              <span className="inline-block w-12 h-1 rounded-full bg-service-red mb-4" aria-hidden />
              <h2 className="text-3xl font-bold text-royal-950 mb-2">Get in Touch</h2>
              <p className="text-slate-600 font-medium">We&apos;re here when{'\u00A0'}you need us</p>
            </div>

            <div className="flex flex-col gap-4">
              <a href="tel:9499109931" aria-label="Call (949) 910-9931" className="flex items-start gap-4 group">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-slate-200 flex items-center justify-center text-royal-950 shrink-0 group-hover:bg-service-red group-hover:text-white group-hover:border-service-red transition-all">
                  <Icon icon="solar:phone-calling-bold" className="text-lg sm:text-xl" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-slate-500 text-xs sm:text-sm font-medium uppercase tracking-wider mb-0.5">Contact</p>
                  <span className="text-royal-950 text-sm sm:text-base font-medium whitespace-nowrap group-hover:text-service-red transition-colors">(949) 910-9931</span>
                </div>
              </a>

              <a href="mailto:service@royalapplianceservices.com" aria-label="Email us" className="flex items-start gap-4 group">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-slate-200 flex items-center justify-center text-royal-950 shrink-0 group-hover:bg-service-red group-hover:text-white group-hover:border-service-red transition-all">
                  <Icon icon="solar:letter-bold" className="text-lg sm:text-xl" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-slate-500 text-xs sm:text-sm font-medium uppercase tracking-wider mb-0.5">Email</p>
                  <span className="text-royal-950 text-sm sm:text-base font-medium break-all sm:whitespace-nowrap block group-hover:text-service-red transition-colors">service@royalapplianceservices.com</span>
                </div>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=58+Pinnacle+Dr,+Lake+Forest,+CA+92630"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-slate-200 flex items-center justify-center text-royal-950 shrink-0 group-hover:bg-service-red group-hover:text-white group-hover:border-service-red transition-all">
                  <Icon icon="solar:map-point-bold" className="text-lg sm:text-xl" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-slate-500 text-xs sm:text-sm font-medium uppercase tracking-wider mb-0.5">Location</p>
                  <span className="text-royal-950 text-sm sm:text-base font-medium group-hover:text-service-red transition-colors">58 Pinnacle Dr, Lake Forest, CA 92630</span>
                </div>
              </a>

              <div className="flex items-center justify-center gap-3 pt-2">
                <div className="inline-flex items-center gap-3 bg-green-50 border border-green-100 px-4 py-2 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-bold text-green-800">Technicians on Standby</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-royal-950 mb-6">Contact Information</h2>
      <div className="flex gap-4 items-center">
        <div className="w-12 h-12 bg-royal-100 rounded-full flex items-center justify-center text-royal-950">
          <Icon icon="solar:phone-calling-bold" className="text-2xl" />
        </div>
        <div>
          <p className="text-sm text-slate-500 font-bold uppercase">Phone</p>
          <a href="tel:9499109931" className="text-xl font-bold text-royal-950 hover:text-service-red transition-colors">(949) 910-9931</a>
        </div>
      </div>
      <div className="flex gap-4 items-center">
        <div className="w-12 h-12 bg-royal-100 rounded-full flex items-center justify-center text-royal-950">
          <Icon icon="solar:letter-bold" className="text-2xl" />
        </div>
        <div>
          <p className="text-sm text-slate-500 font-bold uppercase">Email</p>
          <a href="mailto:service@royalapplianceservices.com" className="text-xl font-bold text-royal-950 hover:text-service-red transition-colors break-all">service@royalapplianceservices.com</a>
        </div>
      </div>
      <div className="flex gap-4 items-center">
        <div className="w-12 h-12 bg-royal-100 rounded-full flex items-center justify-center text-royal-950">
          <Icon icon="solar:map-point-bold" className="text-2xl" />
        </div>
        <div>
          <p className="text-sm text-slate-500 font-bold uppercase">Address</p>
          <span className="text-xl font-bold text-royal-950">{BUSINESS.address}</span>
        </div>
      </div>
      <div className="flex items-center gap-3 pt-2">
        <div className="inline-flex items-center gap-3 bg-green-50 border border-green-100 px-4 py-2 rounded-full">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-bold text-green-800">Technicians on Standby</span>
        </div>
      </div>
    </div>
  );
}
