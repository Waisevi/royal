import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import BookingForm from "@/components/BookingForm";
import JsonLd from "@/components/JsonLd";
import { getFaqPageJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "FAQ | Appliance Repair Questions | Royal Appliance",
  description: "Frequently asked questions about appliance repair, pricing, warranties, and same-day service in Orange County. Get answers before you book.",
};

export default function FAQPage() {
    return (
        <main className="min-h-screen bg-slate-50 pt-0">
            <JsonLd data={getFaqPageJsonLd()} />

            <div className="bg-royal-950 pt-24 pb-16 text-center text-white">
                <h1 className="text-4xl font-bold mb-4">Frequently Asked <span className="hero-gradient-text">Questions</span></h1>
            </div>

            <div className="max-w-3xl mx-auto px-4 pt-0 pb-16">
                <FAQ />
            </div>

            <section className="bg-royal-50 py-16">
                <div className="max-w-xl mx-auto px-4">
                    <h2 className="text-center text-2xl font-bold text-royal-950 mb-8">Still have questions?</h2>
                    <BookingForm />
                </div>
            </section>

            <Footer />
        </main>
    );
}
