'use client';

import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import ServiceReviews from "@/components/ServiceReviews";
import HeroBackground from "@/components/HeroBackground";
import HeroContent from "@/components/HeroContent";
import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';

export default function DryerPage() {
    const { openModal } = useModal();

    return (
        <main className="min-h-screen bg-slate-50 pt-0">
            {/* Hero Section with Background Image */}
            <div className="text-center text-white relative overflow-hidden" style={{ height: '120vh', minHeight: '120vh' }}>
                <HeroBackground src="/media/backgrounds/optimized/Dryer after repair 2.webp" alt="Dryer repair background" />
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.15),transparent_40%)] pointer-events-none z-[1]" />
                <div className="relative z-10 h-full flex items-center justify-center pt-24 pb-20">
                    <HeroContent 
                        title="Dryer Repair" 
                        description="Expert repair for gas and electric dryers of all major brands in Orange County" 
                    />
                </div>
            </div>

            <ServiceReviews />

            {/* Service Description */}
            <section className="pt-0 pb-16 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Common Dryer Problems & Expert Solutions</h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                At Royal Appliance Services, we provide professional repair for gas and electric dryers from all major brands. A faulty dryer can lead to long drying times, high energy bills, or even safety hazards.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                Our certified technicians are here to fix the issue fast, reliably, and affordably, ensuring your laundry room is back in action as soon as possible.
                            </p>
                        </div>

                        {/* Brands Section */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                            <h2 className="text-2xl font-bold text-royal-950 mb-6">We Repair All Major Dryer Brands</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4">
                                {[
                                    'LG', 'Samsung', 'Whirlpool', 'Maytag', 'GE', 'Kenmore', 'Bosch', 'Miele',
                                    'Electrolux', 'Frigidaire', 'Speed Queen', 'Haier', 'Amana', 'Asko', 'Hotpoint',
                                    'Fisher & Paykel', 'Roper', 'Sharp', 'Blomberg', 'Crosley', 'Magic Chef', 'Beko',
                                    'Thor Kitchen', 'Gaggenau', 'Summit', 'Hisense', 'Bravos'
                                ].map((brand) => (
                                    <div key={brand} className="flex items-center gap-2 text-slate-700">
                                        <Icon icon="solar:verified-check-bold" className="text-service-red text-lg shrink-0" />
                                        <span className="text-sm font-medium">{brand}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Problems Section */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Dryer Problems We Solve</h2>
                            <p className="text-slate-600 mb-8">
                                Don't let a broken dryer slow you down. We handle these common issues:
                            </p>

                            <div className="space-y-8">
                                {/* Heating & Efficiency */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="mdi:flash" className="text-service-red text-3xl shrink-0" />
                                        <h3 className="text-xl font-bold text-royal-950">Heating & Efficiency</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Dryer Not Heating
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Not Producing Enough Heat
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Dryer Takes Too Long to Dry
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Burning Smell
                                        </li>
                                    </ul>
                                </div>

                                {/* Power & Cycles */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="solar:power-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Power & Cycles</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Dryer Not Turning On
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Dryer Shuts Off Mid-Cycle
                                        </li>
                                    </ul>
                                </div>

                                {/* Mechanical & Noise */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-service-red/20">
                                        <Icon icon="solar:settings-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Mechanical & Noise</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Drum Won’t Spin or Tumble
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Loud Noises (Squeaks/Bangs)
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Clothes Wrinkled or Still Damp
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Clogged Dryer Vent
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
                                        <p className="text-slate-300 text-sm">Specialists in gas & electric models</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:clock-circle-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Same-Day Service</h4>
                                        <p className="text-slate-300 text-sm">Fast response, no delays</p>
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
                                        <p className="text-slate-300 text-sm">Backed by our service warranty</p>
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
