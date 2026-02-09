import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Our Services | Appliance Repair & Home Services | Royal Appliance",
  description: "Comprehensive appliance repair and home services in Orange County: refrigerators, washers, dryers, ovens, dishwashers, and more. Licensed, same-day service.",
};

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-slate-50 pt-0">

            <div className="bg-royal-950 pt-24 pb-16 text-center text-white">
                <h1 className="text-4xl font-bold mb-4">Our <span className="hero-gradient-text">Services</span></h1>
                <p className="text-slate-400 max-w-2xl mx-auto px-4">Comprehensive diagnostics and repair for all premium residential appliances.</p>
            </div>

            <Services />

            <section className="pt-0 pb-12 px-4 max-w-3xl mx-auto">
                <BookingForm />
            </section>

            <Footer />
        </main>
    );
}
