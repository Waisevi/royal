'use client';

import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';

export default function PricingPage() {
    const { openModal } = useModal();

    const pricingCategories = [
        {
            title: "Standard Service",
            price: "Starting at $185",
            note: "Minimum Labor (Any Appliance)",
            icon: "solar:settings-bold"
        },
        {
            title: "Washers & Dishwashers",
            price: "$185 – $250",
            note: "Drain Blockage / Cleaning",
            icon: "solar:washing-machine-bold"
        },
        {
            title: "Dryer Services",
            price: "$185 – $250",
            note: "Cleaning & Vent Services",
            icon: "solar:wind-bold"
        },
        {
            title: "Stacked Units",
            price: "$250 – $400",
            note: "Two-Technician Service Required",
            icon: "solar:layers-bold"
        },
        {
            title: "Microwaves",
            price: "$185 – $250",
            note: "Built-In / Over-the-Range",
            icon: "solar:fire-bold"
        },
        {
            title: "Garbage Disposal",
            price: "$185 – $225",
            note: "Replacement & Plumbing Mods",
            icon: "solar:trash-bin-2-bold"
        }
    ];

    const complexRepairs = [
        {
            title: "Refrigerator & Freezer",
            sub: [
                { label: "Average Labor", price: "Starting at $185" },
                { label: "Compressor Replacement", price: "$350 – $1,000" },
                { label: "Sealed System Rebuild", price: "$650 – $1,500" }
            ],
            icon: "solar:fridge-bold"
        },
        {
            title: "Oven, Stove & Range",
            sub: [
                { label: "Typical Labor", price: "Starting at $185" },
                { label: "Double Oven Extraction", price: "$350 – $450" }
            ],
            icon: "solar:chef-hat-bold"
        }
    ];

    return (
        <main className="min-h-screen bg-slate-50 pt-0">
            {/* Hero Section — цена диагностики в блоке, кнопки ниже, меньше пустого пространства */}
            <div className="bg-royal-900 text-center text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.2),transparent 50%)] pointer-events-none" />
                <div className="relative z-10 max-w-4xl xl:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-32 pb-16 sm:pt-28 sm:pb-20 md:pt-32 md:pb-24">
                    <h1 className="text-4xl md:text-6xl font-bold mb-3 tracking-tight">
                        Transparent <span className="hero-gradient-text">Pricing</span>
                    </h1>
                    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-medium">
                        Premium service with no hidden costs.
                    </p>

                    {/* Цена диагностики — сразу видна, без CTA в хиро */}
                    <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 px-6 py-5 rounded-2xl bg-white/10 border border-white/20">
                        <span className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Diagnostic fee</span>
                        <span className="text-4xl md:text-5xl font-bold text-white">$85</span>
                        <span className="text-slate-400 text-sm">waived with repair</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-14 sm:pt-16 pb-20">
                {/* Diagnostic Fee Policy */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-12 mb-20">
                    <div className="bg-royal-950 text-white p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden group hover:shadow-service-red/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Icon icon="solar:clipboard-check-bold" className="text-8xl" />
                        </div>
                        <h2 className="text-3xl font-bold mb-6 relative z-10">Diagnostic Fee Policy</h2>
                        <div className="space-y-6 relative z-10">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-service-red/20 rounded-xl flex items-center justify-center shrink-0">
                                    <span className="text-service-red font-bold text-xl">$85</span>
                                </div>
                                <p className="text-slate-300 text-lg">Standard diagnostic fee for expert inspection across Orange County.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center shrink-0">
                                    <Icon icon="solar:check-circle-bold" className="text-green-500 text-2xl" />
                                </div>
                                <p className="text-slate-300 text-lg"><strong>Fee Waived with Repair:</strong> The $85 diagnostic fee is applied directly to your labor costs if you proceed with the repair.</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-6 group hover:border-service-red transition-colors">
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-service-red shrink-0 group-hover:scale-110 transition-transform">
                                <Icon icon="solar:verified-check-bold" className="text-3xl" />
                            </div>
                            <div>
                                <h3 className="font-bold text-royal-950 text-xl mb-1">30-Day Guarantee</h3>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">If we completed a related repair within the last 30 days, any follow-up diagnostic fee is waived.</p>
                            </div>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-6 group hover:border-service-red transition-colors">
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-service-red shrink-0 group-hover:scale-110 transition-transform">
                                <Icon icon="solar:users-group-rounded-bold" className="text-3xl" />
                            </div>
                            <div>
                                <h3 className="font-bold text-royal-950 text-xl mb-1">Additional Assistance</h3>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">Labor involving dollies or additional technicians will be quoted and approved upfront.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Labor Pricing Guide */}
                <div className="mb-20">
                    <div className="text-center mb-12 animate-fade-in-up">
                        <h2 className="text-4xl font-bold text-royal-950 mb-4 tracking-tight">Labor Pricing Guide</h2>
                        <div className="inline-block bg-service-red/5 text-service-red px-6 py-2 rounded-full font-bold text-sm tracking-wide uppercase">
                            Final quote provided after diagnosis
                        </div>
                        <p className="mt-6 text-slate-500 max-w-2xl mx-auto font-medium">
                            Transparent labor ranges based on task complexity. Parts are quoted separately using original manufacturer pricing.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {pricingCategories.map((cat, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-royal-200 transition-all group">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="w-12 h-12 bg-service-red/10 rounded-xl flex items-center justify-center text-service-red group-hover:bg-service-red group-hover:text-white transition-all duration-300">
                                        <Icon icon={cat.icon} className="text-2xl" />
                                    </div>
                                    <div className="text-right">
                                        <div className="text-service-red font-bold text-lg">{cat.price}</div>
                                    </div>
                                </div>
                                <h4 className="font-bold text-royal-950 text-lg mb-2">{cat.title}</h4>
                                <p className="text-slate-400 text-sm font-medium">{cat.note}</p>
                            </div>
                        ))}

                        {complexRepairs.map((cat, idx) => (
                            <div key={idx} className="lg:col-span-1 bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl transition-all">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 bg-service-red/10 rounded-xl flex items-center justify-center text-service-red shrink-0">
                                        <Icon icon={cat.icon} className="text-2xl" />
                                    </div>
                                    <h4 className="font-bold text-royal-950 text-lg">{cat.title}</h4>
                                </div>
                                <div className="space-y-6">
                                    {cat.sub.map((item, i) => (
                                        <div key={i} className="flex justify-between items-start border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                                            <div className="text-slate-500 text-sm font-medium pr-4">{item.label}</div>
                                            <div className="text-service-red font-bold text-sm text-right shrink-0">{item.price}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Important Note Block */}
                <div className="bg-gradient-to-br from-royal-950 to-royal-900 p-10 rounded-3xl shadow-2xl text-white relative overflow-hidden">
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-service-red/10 blur-[100px] pointer-events-none"></div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                        <div>
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                                <Icon icon="solar:info-circle-bold" className="text-service-red text-3xl" />
                                Variables Affecting Price
                            </h3>
                            <p className="text-slate-400 font-medium mb-8">
                                Every engineering task is unique. Our final commitment to a price happens after a full on-site diagnosis.
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    'Appliance Accessibility',
                                    'Specific Brand Protocols',
                                    'Task Complexity',
                                    'Safety Requirements',
                                    'High-Tech Components',
                                    'Specialized Tools Needed'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                                        <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 text-center">
                            <h4 className="text-xl font-bold mb-2">Ready to restore reliability?</h4>
                            <p className="text-slate-400 text-sm mb-6">Book your factory-grade diagnostic today.</p>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <a href="tel:9499109931" className="flex-1 bg-service-red text-white py-4 rounded-xl font-bold hover:bg-service-darkred transition-all shadow-lg shadow-service-red/20 flex items-center justify-center gap-2">
                                    <Icon icon="solar:phone-calling-bold" />
                                    <span>(949) 910-9931</span>
                                </a>
                                <button onClick={openModal} className="flex-1 bg-white/10 text-white py-4 rounded-xl font-bold border border-white/20 hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                                    <Icon icon="solar:calendar-date-bold" className="text-service-red" />
                                    <span>Schedule Appointment</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
