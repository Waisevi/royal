'use client';

import { Icon } from '@iconify/react';
import { BUSINESS } from '@/lib/structured-data';

export default function ReviewsBar() {
    return (
        <div className="bg-white border-b border-royal-100 py-6 md:py-8 relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-service-red to-blue-500 opacity-20"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 lg:gap-10 xl:gap-12">

                {/* Google - Juicy & Big */}
                <div className="flex items-center gap-4 bg-slate-50 border border-slate-100 px-6 py-3 rounded-2xl shadow-sm hover:shadow-md transition-shadow w-full md:w-auto justify-center md:justify-start">
                    <div className="bg-white p-2 rounded-full shadow-inner">
                        <Icon icon="logos:google-icon" width={32} height={32} />
                    </div>
                    <div>
                        <div className="flex text-[#F4B400] text-lg mb-1">
                            <Icon icon="solar:star-bold" width={18} height={18} />
                            <Icon icon="solar:star-bold" width={18} height={18} />
                            <Icon icon="solar:star-bold" width={18} height={18} />
                            <Icon icon="solar:star-bold" width={18} height={18} />
                            <Icon icon="solar:star-bold" width={18} height={18} />
                        </div>
                        <p className="text-sm font-extrabold text-royal-950 uppercase tracking-wide">5.0 Excellent <span className="text-slate-400 font-semibold normal-case ml-1">(128 reviews)</span></p>
                    </div>
                </div>

                {/* Yelp - Juicy & Big */}
                <div className="flex items-center gap-4 bg-slate-50 border border-slate-100 px-6 py-3 rounded-2xl shadow-sm hover:shadow-md transition-shadow w-full md:w-auto justify-center md:justify-start">
                    <div className="bg-white p-2 rounded-full shadow-inner">
                        <Icon icon="fa-brands:yelp" width={32} height={32} className="text-[#d32323]" />
                    </div>
                    <div>
                        <div className="flex text-[#d32323] text-lg mb-1">
                            <Icon icon="solar:star-bold" width={18} height={18} />
                            <Icon icon="solar:star-bold" width={18} height={18} />
                            <Icon icon="solar:star-bold" width={18} height={18} />
                            <Icon icon="solar:star-bold" width={18} height={18} />
                            <Icon icon="solar:star-bold" width={18} height={18} />
                        </div>
                        <p className="text-sm font-extrabold text-royal-950 uppercase tracking-wide">5.0 Top Rated <span className="text-slate-400 font-semibold normal-case ml-1">(84 reviews)</span></p>
                    </div>
                </div>

                {/* Trust Badge - Juicy & Big */}
                <div className="flex items-center gap-3 bg-green-50 px-6 py-3 rounded-2xl border border-green-100 shadow-sm w-full md:w-auto justify-center md:justify-start">
                    <div className="bg-white p-1.5 rounded-full border border-green-100">
                        <Icon icon="solar:verified-check-bold" width={24} height={24} className="text-green-600" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-0.5">Officially Certified</p>
                        <p className="text-sm font-bold text-green-800">License #{BUSINESS.licenseId}</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
