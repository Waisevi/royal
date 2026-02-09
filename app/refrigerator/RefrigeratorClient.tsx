'use client';

import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';
import BookingForm from "@/components/BookingForm";
import ServiceReviews from "@/components/ServiceReviews";
import HeroBackground from "@/components/HeroBackground";
import HeroContent from "@/components/HeroContent";

export default function RefrigeratorClient() {
    const { openModal } = useModal();

    return (
        <>
            {/* Hero Section with Background Image */}
            <div className="pt-24 pb-20 text-center text-white relative overflow-hidden flex items-center" style={{ height: '120vh', minHeight: '120vh' }}>
                <HeroBackground src="/media/backgrounds/optimized/alt2.webp" alt="Refrigerator repair background" />
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.15),transparent_40%)] pointer-events-none z-[1]" />
                <HeroContent 
                    title="Refrigerator Repair" 
                    description="Fast and reliable refrigerator repair for all major brands in Orange County" 
                />
            </div>

            <ServiceReviews />

            {/* Service Description */}
            <section className="pt-0 pb-16 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Common Refrigerator Problems & Expert Repair Services</h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                At Royal Appliance Services, we specialize in repairing all major refrigerator brands to ensure your fridge, freezer, and ice maker operate efficiently. A malfunctioning refrigerator can lead to food spoilage, increased energy bills, and expensive future repairs if not addressed promptly.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                Whether you own a French door, side-by-side, top freezer, bottom freezer, or built-in refrigerator, our certified technicians provide fast, reliable, and affordable repair services to restore proper cooling and performance.
                            </p>
                        </div>

                        {/* Problems Section */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Top Refrigerator Problems We Solve</h2>
                            <p className="text-slate-600 mb-8">
                                Don&apos;t let your food spoil. Our expert technicians handle a wide range of refrigerator issues:
                            </p>

                            <div className="space-y-8">
                                {/* Cooling Issues */}
                                <div className="relative">
                                    {/* Decorative background elements */}
                                    <div className="absolute top-0 right-0 w-48 h-48 bg-service-red/5 rounded-full blur-[80px] pointer-events-none"></div>
                                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-royal-800/10 rounded-full blur-[60px] pointer-events-none"></div>
                                    
                                    <div className="relative">
                                        <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                            <Icon icon="mdi:snowflake" className="text-service-red text-3xl shrink-0" />
                                            <h3 className="text-xl font-bold text-royal-950">Cooling Issues</h3>
                                        </div>
                                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                            <li className="flex items-center gap-2 text-slate-700">
                                                <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                                Not Cooling Properly
                                            </li>
                                            <li className="flex items-center gap-2 text-slate-700">
                                                <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                                Freezer Not Freezing
                                            </li>
                                            <li className="flex items-center gap-2 text-slate-700">
                                                <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                                Runs Constantly
                                            </li>
                                            <li className="flex items-center gap-2 text-slate-700">
                                                <span className="w-1.5 h-1.5 bg-service-red rounded-full shrink-0"></span>
                                                Frost Build-Up
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Water & Ice */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="solar:waterdrops-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Water & Ice</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Ice Maker Not Working
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Water Dispenser Not Working
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Refrigerator Leaking Water
                                        </li>
                                    </ul>
                                </div>

                                {/* Mechanical & Display */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-service-red/20">
                                        <Icon icon="solar:settings-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Mechanical & Display</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Loud Noises (Buzzing/Rattling)
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Door Not Sealing Properly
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
                                Why Choose Royal Appliance Services?
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:shield-check-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Certified Technicians</h4>
                                        <p className="text-slate-300 text-sm">Experts in all refrigerator styles & brands</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:clock-circle-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Same-Day Service</h4>
                                        <p className="text-slate-300 text-sm">Fast repair when you need it most</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:tag-price-bold-duotone" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Transparent Pricing</h4>
                                        <p className="text-slate-300 text-sm">No surprises, just honest rates</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:star-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Satisfaction Guaranteed</h4>
                                        <p className="text-slate-300 text-sm">All repairs backed by our warranty</p>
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
        </>
    );
}
