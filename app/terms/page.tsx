import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | Royal Appliance Services",
  description: "Terms of service for Royal Appliance Services. Service authorization, scheduling, and communication when you request appliance repair in Orange County.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50 pt-0">
      <div className="max-w-3xl mx-auto px-4 pt-24 pb-16">
        <h1 className="text-3xl font-bold text-royal-950 mb-8">Terms of Service</h1>
        <div className="prose prose-slate max-w-none text-slate-700">
          <p className="lead text-slate-600">
            These Terms of Service govern your use of the Royal Appliance Services website and service requests.
          </p>

          <h2 className="text-xl font-bold text-royal-950 mt-8 mb-3">Accuracy & Contact</h2>
          <p>
            By submitting a service request or contacting us, you agree to provide accurate information and allow us to contact you regarding your inquiry, scheduling, and service updates.
          </p>

          <h2 className="text-xl font-bold text-royal-950 mt-8 mb-3">Service & Pricing</h2>
          <p>
            Service availability, pricing, and scheduling are subject to confirmation. Estimates may vary based on diagnostics, parts availability, and service scope.
          </p>

          <h2 className="text-xl font-bold text-royal-950 mt-8 mb-3">SMS Notifications</h2>
          <p>
            If you consent to SMS notifications, message frequency may vary and message/data rates may apply. You can opt out at any time by replying STOP.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
