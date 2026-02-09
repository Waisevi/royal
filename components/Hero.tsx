'use client';

// Hero section component
import Image from 'next/image';
import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';
import { BUSINESS } from '@/lib/structured-data';

const TRUST_ITEMS = [
    { icon: 'solar:verified-check-bold', label: 'Bonded & Insured' },
    { icon: 'solar:clock-circle-bold', label: 'Same Day Service' },
    { icon: 'solar:medal-ribbon-star-bold', label: '90-Day Warranty' },
    { icon: 'solar:users-group-rounded-bold', label: 'Family Owned' },
];

export default function Hero() {
    const { openModal } = useModal();

    return (
        <header className="relative w-full flex items-center justify-center overflow-hidden bg-royal-950" style={{ height: '120vh', minHeight: '120vh' }}>
            {/* Background Image: mobile — hero2-mobile.webp, desktop — hero2.webp */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none">
                {/* Mobile image */}
                <div className="absolute inset-0 md:hidden">
                    <Image
                        src="/media/backgrounds/optimized/hero2-mobile.webp"
                        alt="Royal Appliance Services"
                        fill
                        className="object-cover"
                        sizes="100vw"
                        priority
                        fetchPriority="high"
                        quality={85}
                    />
                </div>
                {/* Desktop image */}
                <div className="hidden md:block absolute inset-0">
                    <Image
                        src="/media/backgrounds/optimized/hero2.webp"
                        alt="Royal Appliance Services"
                        fill
                        className="object-cover"
                        sizes="100vw"
                        priority
                        fetchPriority="high"
                        quality={85}
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-royal-950/50 via-royal-900/40 to-royal-950/55"></div>
                <div className="absolute inset-0 bg-blue-900/25" aria-hidden />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            </div>

            <div className="relative z-10 w-full max-w-6xl lg:max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 xl:px-8 2xl:px-12 pt-44 sm:pt-24 pb-24 min-h-full flex flex-col lg:grid lg:grid-cols-[1fr,280px] xl:grid-cols-[1fr,300px] 2xl:grid-cols-[1fr,340px] lg:gap-x-8 xl:gap-x-10 2xl:gap-x-16 lg:gap-y-4 lg:items-center">
                {/* 1) Текст + иконки — на мобке первый, на lg левая колонка (как раньше) */}
                <div className="flex-1 text-left max-w-2xl xl:max-w-3xl min-w-0 lg:col-start-1 lg:row-start-1">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-5 lg:mb-6 drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)]">
                        Expert Repairs, <span className="hero-gradient-text">Royal Service.</span> Orange County's Trusted <span className="hero-gradient-text">Choice.</span>
                    </h1>
                    <p className="text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl text-slate-200 font-medium mb-8 lg:mb-10 leading-relaxed">
                        Premium appliance repair services. We bring technical expertise and white-glove care to your home. Licensed, bonded, and trusted.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 lg:gap-6 xl:gap-8 2xl:gap-10 md:min-w-0">
                        {TRUST_ITEMS.map((item) => (
                            <div key={item.label} className="flex flex-col items-center gap-2 min-w-0">
                                <div className="w-10 h-10 shrink-0 rounded-full border-2 border-white/30 bg-white/5 flex items-center justify-center">
                                    <Icon icon={item.icon} className="text-white text-lg" aria-hidden />
                                </div>
                                <span className="text-[10px] sm:text-xs font-bold text-white uppercase tracking-[0.12em] md:tracking-[0.08em] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] text-center md:whitespace-nowrap">
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Reviews Block - между элементами доверия и лицензией */}
                    <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 md:gap-4">
                        {/* Google Rating */}
                        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 shadow-lg">
                            <div className="bg-white/10 p-2 rounded-lg border border-white/20">
                                <Icon icon="logos:google-icon" width={24} height={24} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex text-[#F4B400] mb-1">
                                    <Icon icon="solar:star-bold" width={14} height={14} />
                                    <Icon icon="solar:star-bold" width={14} height={14} />
                                    <Icon icon="solar:star-bold" width={14} height={14} />
                                    <Icon icon="solar:star-bold" width={14} height={14} />
                                    <Icon icon="solar:star-bold" width={14} height={14} />
                                </div>
                                <p className="text-[10px] sm:text-xs font-bold text-white uppercase tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                                    5.0 Rating <span className="text-white/70 font-medium normal-case ml-1">• 100+ Reviews</span>
                                </p>
                            </div>
                        </div>

                        {/* Yelp Rating */}
                        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 shadow-lg">
                            <div className="bg-white/10 p-2 rounded-lg border border-white/20">
                                <Icon icon="fa-brands:yelp" width={24} height={24} className="text-[#d32323]" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex text-[#d32323] mb-1">
                                    <Icon icon="solar:star-bold" width={14} height={14} />
                                    <Icon icon="solar:star-bold" width={14} height={14} />
                                    <Icon icon="solar:star-bold" width={14} height={14} />
                                    <Icon icon="solar:star-bold" width={14} height={14} />
                                    <Icon icon="solar:star-bold" width={14} height={14} />
                                </div>
                                <p className="text-[10px] sm:text-xs font-bold text-white uppercase tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                                    5.0 Rating <span className="text-white/70 font-medium normal-case ml-1">• 80+ Reviews</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Лицензия — перемещена выше, прямо под рейтингами */}
                    <div className="mt-4 md:mt-5 flex justify-center sm:justify-start w-full">
                        <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl border-2 border-emerald-400/40 bg-emerald-900/40 backdrop-blur-sm shrink-0 shadow-lg shadow-emerald-950/30">
                            <div className="w-11 h-11 rounded-xl bg-emerald-500/25 flex items-center justify-center border border-emerald-400/20">
                                <Icon icon="solar:shield-check-bold" className="text-emerald-300 text-xl" aria-hidden />
                            </div>
                            <div>
                                <span className="block text-[10px] font-bold text-emerald-200 uppercase tracking-wider drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">Licensed</span>
                                <span className="block text-base font-bold text-white tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">#{BUSINESS.licenseId}</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* 2) CTA — на мобке второй, на lg правая колонка (как раньше) */}
                <div className="flex-shrink-0 w-full sm:max-w-[340px] lg:max-w-[280px] xl:max-w-[300px] 2xl:max-w-[340px] mt-10 lg:mt-0 lg:col-start-2 lg:row-start-1 lg:row-end-3 lg:self-center">
                    <div className="bg-royal-950/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 lg:p-5 xl:p-6 shadow-xl">
                        <h2 className="text-lg font-bold text-white mb-0.5">Quick Request</h2>
                        <p className="text-slate-400 text-xs font-medium mb-4 flex items-center gap-1.5">
                            <Icon icon="solar:clock-circle-bold" className="text-slate-500 text-sm" aria-hidden />
                            Response within 15 minutes
                        </p>
                        <div className="space-y-3">
                            <a
                                href="tel:9499109931"
                                aria-label="Call (949) 910-9931"
                                className="w-full bg-white text-royal-950 py-4 sm:py-4 md:py-5 rounded-lg text-base sm:text-lg font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 min-h-[52px] sm:min-h-[56px]"
                            >
                                <Icon icon="solar:phone-calling-bold" className="text-lg sm:text-xl" aria-hidden />
                                Call (949) 910-9931
                            </a>
                            <button
                                onClick={openModal}
                                className="w-full bg-white/10 border border-white/20 text-white py-4 sm:py-4 md:py-5 rounded-lg text-base sm:text-lg font-bold hover:bg-white/20 transition-colors flex items-center justify-center gap-2 min-h-[52px] sm:min-h-[56px]"
                            >
                                <Icon icon="solar:clipboard-list-bold" className="text-lg sm:text-xl" aria-hidden />
                                Book Online
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
