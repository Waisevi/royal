import type { Metadata } from "next";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import ContactInfo from "@/components/ContactInfo";

export const metadata: Metadata = {
  title: "Contact Us | Royal Appliance Services",
  description: "Contact Royal Appliance for same-day appliance repair in Orange County. Call (949) 910-9931 or send a request. We're here to help.",
};

export default function ContactUsPage() {
  return (
    <main className="min-h-screen bg-slate-50 pt-0">
      <div className="bg-royal-950 pt-24 pb-16 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Contact <span className="hero-gradient-text">Us</span></h1>
        <p className="text-slate-400 max-w-2xl mx-auto px-4">Urgent repairs or scheduled maintenance. We are here to help.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-10 sm:pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <ContactInfo />
          </div>
          <div>
            <BookingForm />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
