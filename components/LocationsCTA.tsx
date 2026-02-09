'use client';

import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';
import { BUSINESS } from '@/lib/structured-data';

export default function LocationsCTA() {
    const { openModal } = useModal();

    return (
        <section className="pt-6 sm:pt-10 pb-24 px-4">
            <div className="max-w-4xl mx-auto">
                <p className="text-center text-black text-base sm:text-lg font-medium mb-10 max-w-2xl mx-auto">
                    We serve all of Orange County. Schedule your repair below or give us a call — same-day service when available.
                </p>
                <div className="rounded-3xl bg-gradient-to-br from-royal-950 to-royal-900 p-10 md:p-14 text-center relative overflow-hidden border border-white/5 shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-service-red/10 rounded-full blur-[80px] pointer-events-none" aria-hidden />
                    <div className="relative">
                        <span className="inline-block w-12 h-1 rounded-full bg-service-red mb-6" aria-hidden />
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Ready for Service?</h2>
                        <p className="text-slate-400 font-medium mb-8">Same-day slots when available. Book online or call.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button
                                type="button"
                                onClick={openModal}
                                className="inline-flex items-center gap-2 bg-service-red text-white px-8 py-4 rounded-full font-bold hover:bg-service-darkred transition-colors shadow-lg shadow-service-red/30"
                            >
                                Book Online
                                <Icon icon="solar:arrow-right-linear" className="text-lg" aria-hidden />
                            </button>
                            <a
                                href="tel:9499109931"
                                aria-label="Call (949) 910-9931"
                                className="inline-flex items-center gap-2 text-white font-bold hover:text-service-red transition-colors"
                            >
                                <Icon icon="solar:phone-calling-bold" className="text-xl" aria-hidden />
                                (949) 910-9931
                            </a>
                        </div>
                        <p className="mt-6 text-slate-500 text-sm font-medium">
                            {BUSINESS.email} · License #{BUSINESS.licenseId}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
