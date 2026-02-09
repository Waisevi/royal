'use client';

import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import ServiceReviews from "@/components/ServiceReviews";
import HeroBackground from "@/components/HeroBackground";
import HeroContent from "@/components/HeroContent";
import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';

export default function CooktopPage() {
    const { openModal } = useModal();

    return (
        <main className="min-h-screen bg-slate-50 pt-0">
            {/* Hero Section with Background Image */}
            <div className="text-center text-white relative overflow-hidden" style={{ height: '120vh', minHeight: '120vh' }}>
                <HeroBackground src="/media/backgrounds/optimized/cooktop.webp" alt="Cooktop repair background" />
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.15),transparent_40%)] pointer-events-none z-[1]" />
                <div className="relative z-10 h-full flex items-center justify-center pt-24 pb-20">
                    <HeroContent 
                        title="Cooktop Repair" 
                        description="Expert repair for gas, electric, and induction cooktops in Orange County" 
                    />
                </div>
            </div>

            <ServiceReviews />

            {/* Service Description */}
            <section className="pt-0 pb-16 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Expert Cooktop Repair Services</h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                At Royal Appliance Services, we specialize in repairing gas, electric, and induction cooktops from all major brands. Whether your burners won't ignite, the heating elements are faulty, or you have a cracked glass surface, we can help.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                Our certified technicians provide fast, reliable, and affordable repairs to get your kitchen back in order, ensuring you can cook safely and efficiently.
                            </p>
                        </div>

                        {/* Problems Section */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Common Cooktop Problems We Fix</h2>
                            <p className="text-slate-600 mb-8">
                                Don't let a faulty cooktop ruin your dinner. We fix all common issues:
                            </p>

                            <div className="space-y-8">
                                {/* Heating & Buburners */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="mdi:flash" className="text-service-red text-3xl shrink-0" />
                                        <h3 className="text-xl font-bold text-royal-950">Heating & Burners</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Gas Burner Won’t Ignite
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Electric Element Not Heating
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Induction Cooktop Not Detecting Pans
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Weak Heat or Hot Spots
                                        </li>
                                    </ul>
                                </div>

                                {/* Controls & Appearance */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                        <Icon icon="solar:settings-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Controls & Appearance</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Control Knobs or Switches Broken
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Digital Display Errors
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Glass Top Is Cracked or Scratched
                                        </li>
                                    </ul>
                                </div>

                                {/* Safety & Maintenance */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4 pb-2 border-service-red/20">
                                        <Icon icon="solar:danger-triangle-bold" className="text-service-red text-3xl" />
                                        <h3 className="text-xl font-bold text-royal-950">Safety & Maintenance</h3>
                                    </div>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-2">
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Igniter Keeps Clicking
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Strong Gas Odor
                                        </li>
                                        <li className="flex items-center gap-2 text-slate-700">
                                            <span className="w-1.5 h-1.5 bg-service-red rounded-full"></span>
                                            Uneven Flame on Gas Burners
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
                                        <p className="text-slate-300 text-sm">Specialists in gas & induction</p>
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
                                        <p className="text-slate-300 text-sm">Flat-rate pricing, no hidden fees</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:star-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Satisfaction Guaranteed</h4>
                                        <p className="text-slate-300 text-sm">Quality work backed by warranty</p>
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
