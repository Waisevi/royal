'use client';

import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import ServiceReviews from "@/components/ServiceReviews";
import HeroBackground from "@/components/HeroBackground";
import HeroContent from "@/components/HeroContent";
import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';

export default function MicrowavePage() {
    const { openModal } = useModal();

    return (
        <main className="min-h-screen bg-slate-50 pt-0">
            {/* Hero Section with Background Image */}
            <div className="pt-24 pb-20 text-center text-white relative overflow-hidden flex items-center" style={{ height: '120vh', minHeight: '120vh' }}>
                <HeroBackground src="/media/backgrounds/optimized/Microwave repair (1).webp" alt="Microwave repair background" />
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.15),transparent_40%)] pointer-events-none z-[1]" />
                <HeroContent 
                    title="Microwave Repair" 
                    description="Expert repair for countertop, built-in, and over-the-range microwaves in Orange County" 
                />
            </div>

            <ServiceReviews />

            {/* Service Description */}
            <section className="pt-0 pb-16 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Professional Microwave Repair Services</h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                At Royal Appliance Services, we offer expert microwave repair for all major brands. Whether it's a countertop, built-in, over-the-range, or drawer-style microwave, we ensure your appliance operates efficiently.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                A broken microwave can seriously impact your daily routine — that's why we deliver fast, dependable, and affordable repair services to restore full functionality.
                            </p>
                        </div>

                        {/* Problems Section */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Common Microwave Problems We Fix</h2>
                            <p className="text-slate-600 mb-8">
                                Don't replace it, repair it. Our technicians handle all common microwave issues:
                            </p>

                            <div className="space-y-8">
                                {/* Heating & Performance */}
                                <div className="relative">
                                    {/* Decorative background elements */}
                                    <div className="absolute top-0 right-0 w-48 h-48 bg-service-red/5 rounded-full blur-[80px] pointer-events-none"></div>
                                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-royal-800/10 rounded-full blur-[60px] pointer-events-none"></div>
                                    
                                    <div className="relative">
                                        <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                            <Icon icon="mdi:flash" className="text-service-red text-3xl shrink-0" />
                                            <h3 className="text-xl font-bold text-royal-950">Heating & Performance</h3>
                                        </div>
                                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                            <li className="flex items-center gap-2 text-slate-700">
                                                <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                                Microwave Not Heating
                                            </li>
                                            <li className="flex items-center gap-2 text-slate-700">
                                                <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                                Stops Mid-Cycle
                                            </li>
                                            <li className="flex items-center gap-2 text-slate-700">
                                                <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                                Burning Smell
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Controls & Display */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="solar:settings-bold" className="text-service-red text-3xl shrink-0" />
                                        <h3 className="text-xl font-bold text-royal-950">Controls & Display</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                            Buttons or Touchpad Not Working
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                            Display Not Working
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                            Light Not Working
                                        </li>
                                    </ul>
                                </div>

                                {/* Mechanical & Safety */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="solar:danger-triangle-bold" className="text-service-red text-3xl shrink-0" />
                                        <h3 className="text-xl font-bold text-royal-950">Mechanical & Safety</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                            Turntable Not Spinning
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                            Door Won’t Close or Latch
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                            Sparking or Arcing
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                            Unusual Noises
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Trust Block */}
                        <div className="bg-gradient-to-br from-royal-950 to-royal-900 p-8 rounded-2xl shadow-lg text-white mt-8">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Icon icon="solar:verified-check-bold" className="text-service-red text-3xl" />
                                Why Choose Royal?
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:shield-check-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Specialized Technicians</h4>
                                        <p className="text-slate-300 text-sm">Experts in all microwave types</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:clock-circle-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Same-Day Service</h4>
                                        <p className="text-slate-300 text-sm">Fast repair when it matters most</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:tag-price-bold-duotone" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Transparent Pricing</h4>
                                        <p className="text-slate-300 text-sm">Honest rates, no hidden fees</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:star-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Satisfaction Guaranteed</h4>
                                        <p className="text-slate-300 text-sm">Backed by warranty and trust</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar with Booking Form */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-32">
                            <BookingForm />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
