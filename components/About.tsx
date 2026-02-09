'use client';

import { Icon } from '@iconify/react';
import Image from 'next/image';

export default function About() {
    return (
        <section id="about" className="py-24 bg-white border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">

                    {/* Content */}
                    <div>
                        <span className="text-service-red font-bold tracking-widest text-xs uppercase mb-2 block">Professional Standards</span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-royal-950 mb-6 leading-tight">Engineering-Grade <br />Repair Services.</h2>
                        <p className="text-slate-500 text-base mb-8 leading-relaxed">
                            We don&apos;t just &quot;fix&quot; appliances; we restore them to{'\u00A0'}factory specifications using OEM parts and calibrated diagnostic tools.
                        </p>

                        <div className="space-y-6">
                            <div className="flex gap-5">
                                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-royal-50 border border-royal-100 flex items-center justify-center text-royal-950">
                                    <Icon icon="solar:shield-check-bold" className="text-2xl" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-royal-950 mb-1">Licensed & Bonded Technicians</h3>
                                    <p className="text-sm text-slate-600 leading-relaxed font-medium">Fully compliant with California regulations. Background-checked professionals.</p>
                                </div>
                            </div>

                            <div className="flex gap-5">
                                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-royal-50 border border-royal-100 flex items-center justify-center text-royal-950">
                                    <Icon icon="solar:tag-price-bold" className="text-2xl" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-royal-950 mb-1">Transparent Flat-Rate Pricing</h3>
                                    <p className="text-sm text-slate-600 leading-relaxed font-medium">Upfront quotes. No hourly billing surprises. You approve the cost before work begins.</p>
                                </div>
                            </div>

                            <div className="flex gap-5">
                                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-royal-50 border border-royal-100 flex items-center justify-center text-royal-950">
                                    <Icon icon="solar:verified-check-bold" className="text-2xl" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-royal-950 mb-1">Comprehensive Warranty</h3>
                                    <p className="text-sm text-slate-600 leading-relaxed font-medium">90-day guarantee on labor and manufacturer warranty on all installed parts.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Visual */}
                    <div>
                        <div className="relative h-[500px] rounded-lg overflow-hidden bg-slate-100 shadow-2xl">
                            <Image
                                src="/media/backgrounds/optimized/our-story-bg.webp"
                                alt="Royal Appliance Services team"
                                fill
                                className="object-contain object-center"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                        <div className="mt-4 text-center">
                            <div className="text-2xl font-bold text-royal-950 mb-1">10+ Years</div>
                            <div className="text-sm text-slate-600 font-medium">Serving Orange County households & businesses.</div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
