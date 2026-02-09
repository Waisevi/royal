import type { Metadata } from "next";
import Footer from "@/components/Footer";
import About from "@/components/About";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Why Choose Us | Licensed & Bonded | Royal Appliance",
  description: "Orange County's premier appliance repair team. Licensed, bonded, transparent pricing, 90-day warranty. Engineering-grade service since 2015.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-slate-50 pt-0">

            <div className="bg-royal-950 pt-24 pb-16 text-center text-white">
                <h1 className="text-4xl font-bold mb-4">Why Choose Royal <span className="hero-gradient-text">Services</span></h1>
                <p className="text-slate-400 max-w-2xl mx-auto px-4">Licensed, bonded, and bringing engineering precision to every repair.</p>
            </div>

            <About />

            <section className="pt-0 pb-12 bg-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-royal-950 text-2xl font-bold mb-8">Ready to schedule?</h2>
                    <div className="max-w-xl mx-auto text-left">
                        <BookingForm />
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
