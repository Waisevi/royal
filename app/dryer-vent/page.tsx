'use client';

import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import ServiceReviews from "@/components/ServiceReviews";
import HeroBackground from "@/components/HeroBackground";
import HeroContent from "@/components/HeroContent";
import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';

export default function DryerVentPage() {
    const { openModal } = useModal();

    return (
        <main className="min-h-screen bg-slate-50 pt-0">
            {/* Hero Section with Background Image */}
            <div className="text-center text-white relative overflow-hidden" style={{ height: '120vh', minHeight: '120vh' }}>
                <HeroBackground src="/media/backgrounds/optimized/dryer-vent.webp" alt="Dryer Vent cleaning background" />
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.15),transparent_40%)] pointer-events-none z-[1]" />
                <div className="relative z-10 h-full flex items-center justify-center pt-24 pb-20">
                    <HeroContent 
                        title="Dryer Vent Cleaning" 
                        description="Professional dryer vent cleaning to improve efficiency and prevent fire hazards in Orange County" 
                    />
                </div>
            </div>

            <ServiceReviews />

            {/* Service Description */}
            <section className="pt-0 pb-16 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Professional Dryer Vent Cleaning Services</h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                At Royal Appliance Services, we provide expert dryer vent cleaning for residential and commercial properties. A clogged dryer vent is more than just an inconvenience — it's a leading cause of home fires and can significantly increase your energy bills.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                Our certified technicians use professional-grade equipment to remove lint, debris, and obstructions, ensuring your dryer operates safely and at peak efficiency.
                            </p>
                        </div>

                        {/* Problems Section */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Signs You Need Dryer Vent Cleaning</h2>
                            <p className="text-slate-600 mb-8">
                                Don't wait for a fire. Look out for these warning signs:
                            </p>

                            <div className="space-y-8">
                                {/* Performance & Efficiency */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="mdi:flash" className="text-service-red text-3xl shrink-0" />
                                        <h3 className="text-xl font-bold text-royal-950">Performance & Efficiency</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Clothes Taking Too Long to Dry
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Dryer Overheating or Shutting Off
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Increased Energy Bills
                                        </li>
                                    </ul>
                                </div>

                                {/* Odor & Heat */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="solar:danger-triangle-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Odor & Heat</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Burning Smell While Drying
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Clothes are Excessively Hot
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Outside of Dryer is Hot to Touch
                                        </li>
                                    </ul>
                                </div>

                                {/* Visual Clues */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-service-red/20">
                                        <Icon icon="solar:eye-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Visual Clues</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Lint Accumulation Around Vent Opening
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Vent Hood Flap Doesn't Open Properly
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Visible Debris in the Vent Path
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Service in Action — videos */}
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-royal-950 mb-2">Service in Action</h2>
                            <p className="text-slate-500 font-medium mb-6">Watch our professional dryer vent cleaning process.</p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    { src: '/media/videos/Dryer vent cleaning .mp4', title: 'Vent Inspection & Assessment' },
                                    { src: '/media/videos/Dryer vent cleaning 1.mp4', title: 'Professional Lint Removal' },
                                    { src: '/media/videos/Dryer vent cleaning 2.mp4', title: 'Deep Cleaning Process' },
                                ].map((video, i) => (
                                    <div key={i} className="bg-royal-950 rounded-2xl relative overflow-hidden group shadow-xl border border-slate-200 hover:shadow-2xl transition-shadow">
                                        <video
                                            src={video.src}
                                            className="w-full h-auto rounded-2xl"
                                            controls
                                            preload="none"
                                            playsInline
                                        >
                                            Your browser does not support the video tag.
                                        </video>
                                        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-royal-950/90 via-royal-950/60 to-transparent pointer-events-none rounded-b-2xl">
                                            <div className="text-white font-bold text-sm tracking-wide">
                                                {video.title}
                                            </div>
                                        </div>
                                    </div>
                                ))}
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
                                        <h4 className="font-bold mb-1">Safety First</h4>
                                        <p className="text-slate-300 text-sm">Fire prevention experts</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:clock-circle-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Thorough Cleaning</h4>
                                        <p className="text-slate-300 text-sm">Professional-grade equipment</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:tag-price-bold-duotone" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Flat-Rate Pricing</h4>
                                        <p className="text-slate-300 text-sm">No hidden fees, honest rates</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:star-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Satisfaction Guaranteed</h4>
                                        <p className="text-slate-300 text-sm">All work backed by our quality promise</p>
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
