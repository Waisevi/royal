'use client';

import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import ServiceReviews from "@/components/ServiceReviews";
import HeroBackground from "@/components/HeroBackground";
import HeroContent from "@/components/HeroContent";
import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';

export default function WasherPage() {
    const { openModal } = useModal();

    return (
        <main className="min-h-screen bg-slate-50 pt-0">
            {/* Hero Section with Background Image */}
            <div className="text-center text-white relative overflow-hidden" style={{ height: '120vh', minHeight: '120vh' }}>
                <HeroBackground src="/media/backgrounds/optimized/washer.webp" alt="Washer repair background" />
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.15),transparent_40%)] pointer-events-none z-[1]" />
                <div className="relative z-10 h-full flex items-center justify-center pt-24 pb-20">
                    <HeroContent 
                        title="Washer Repair" 
                        description="Professional repair for top-load, front-load, and high-efficiency washing machines in Orange County" 
                    />
                </div>
            </div>

            <ServiceReviews />

            {/* Service Description */}
            <section className="pt-0 pb-16 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Common Washer Problems & Expert Repair Services</h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                At Royal Appliance Services, we provide expert repair for all major washing machine brands — whether it’s a top-load, front-load, or high-efficiency model. A broken washer can throw off your routine, but our certified technicians are here to help.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                We deliver fast, reliable, and affordable repairs that get your machine back to peak performance, saving you time and preventing water damage in your home.
                            </p>
                        </div>

                        {/* Problems Section */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Washing Machine Problems & Solutions</h2>
                            <p className="text-slate-600 mb-8">
                                Don't let laundry pile up. Our expert technicians handle these common washer issues:
                            </p>

                            <div className="space-y-8">
                                {/* Power & Cycles */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="solar:power-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Power & Cycles</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Washer Won’t Start
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Not Spinning
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Not Filling with Water
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Clothes Come Out Soaking Wet
                                        </li>
                                    </ul>
                                </div>

                                {/* Water & Drainage */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="solar:waterdrops-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Water & Drainage</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Not Draining Water
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Leaking Water
                                        </li>
                                    </ul>
                                </div>

                                {/* Mechanical & Hygiene */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-service-red/20">
                                        <Icon icon="solar:danger-triangle-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Mechanical & Hygiene</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Loud Noises (Grinding/Banging)
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Shaking or Vibrating
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Bad Odors (Mold/Mildew)
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Displaying Error Codes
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
                                        <h4 className="font-bold mb-1">Expert Technicians</h4>
                                        <p className="text-slate-300 text-sm">Specialists in all washer models</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:clock-circle-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Same-Day Service</h4>
                                        <p className="text-slate-300 text-sm">Fast help when you need it most</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:tag-price-bold-duotone" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Transparent Pricing</h4>
                                        <p className="text-slate-300 text-sm">No hidden charges, honest rates</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:star-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Satisfaction Guaranteed</h4>
                                        <p className="text-slate-300 text-sm">All work backed by our warranty</p>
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
