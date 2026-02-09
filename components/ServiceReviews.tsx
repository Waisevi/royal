'use client';

import { Icon } from '@iconify/react';

const testimonials = [
    {
        name: "David H.",
        text: "Exceptional precision fixing my Sub-Zero. True professional service.",
        rating: 5
    },
    {
        name: "Sarah M.",
        text: "Arrived exactly on time and fixed our Viking range in under an hour.",
        rating: 5
    },
    {
        name: "Michael R.",
        text: "Expertise with high-end brands is unmatched. Fair labor rate.",
        rating: 5
    }
];

export default function ServiceReviews() {
    return (
        <section className="bg-slate-50 mt-12 sm:mt-16 md:mt-20 pt-12 sm:pt-16 md:pt-20 pb-8 px-4 border-b border-slate-200 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 xl:gap-16">

                    {/* Compact Dashboard */}
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 xl:gap-8 shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 pb-6 lg:pb-0 lg:pr-12 xl:pr-16">
                        <div>
                            <h2 className="text-xl font-black text-royal-950 tracking-tight leading-none mb-2 underline decoration-service-red/20 underline-offset-4">
                                Trusted Results
                            </h2>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1.5">
                                    <Icon icon="logos:google-icon" className="text-sm" />
                                    <span className="text-sm font-bold text-royal-950">4.9/5</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Icon icon="fa-brands:yelp" className="text-sm text-[#d32323]" />
                                    <span className="text-sm font-bold text-royal-950">5.0/5</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex text-service-red text-[10px]">
                            <Icon icon="solar:star-bold" />
                            <Icon icon="solar:star-bold" />
                            <Icon icon="solar:star-bold" />
                            <Icon icon="solar:star-bold" />
                            <Icon icon="solar:star-bold" />
                        </div>
                    </div>

                    {/* Compact Testimonial Slider/Row */}
                    <div className="flex-1 w-full overflow-hidden">
                        <div className="flex flex-col md:flex-row gap-6 xl:gap-8">
                            {testimonials.map((t, i) => (
                                <div key={i} className="flex-1 min-w-0 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:border-service-red/20 transition-colors">
                                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                                        <Icon icon="solar:chat-line-bold" className="text-service-red text-sm" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-slate-600 text-[13px] leading-snug italic mb-2 line-clamp-2">
                                            "{t.text}"
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-royal-950 font-bold text-[11px] truncate">{t.name}</span>
                                            <Icon icon="solar:check-circle-bold" className="text-green-500 text-xs" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Hidden Badge on small screens */}
                    <div className="hidden xl:flex items-center gap-3 bg-royal-950 text-white px-4 py-3 rounded-2xl shrink-0">
                        <Icon icon="solar:verified-check-bold" className="text-service-red text-lg" />
                        <div className="text-[10px] font-bold uppercase tracking-widest leading-none">
                            100% Fixed <br />
                            <span className="text-slate-400 font-medium">Guarantee</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
