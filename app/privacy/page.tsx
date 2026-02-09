import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Royal Appliance Services",
  description: "Privacy policy for Royal Appliance Services. How we collect, use, and protect your information when you request appliance repair services.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 pt-0">
      <div className="max-w-3xl mx-auto px-4 pt-24 pb-16">
        <h1 className="text-3xl font-bold text-royal-950 mb-8">Privacy Policy</h1>
        <div className="prose prose-slate max-w-none text-slate-700">
          <p className="lead text-slate-600">
            This Privacy Policy describes how Royal Appliance Services collects and uses information you provide when you request service, contact us, or use our website.
          </p>

          <h2 className="text-xl font-bold text-royal-950 mt-8 mb-3">Information We Collect</h2>
          <p>
            We collect information you submit through forms, phone calls, or email, such as your name, contact details, service address, and service request details. We use this information to respond to inquiries, schedule service, and provide customer support.
          </p>

          <h2 className="text-xl font-bold text-royal-950 mt-8 mb-3">How We Use & Share Information</h2>
          <p>
            We do not sell your personal information. We may share information with service providers who assist in delivering our services, and only as needed to fulfill your request.
          </p>

          <h2 className="text-xl font-bold text-royal-950 mt-8 mb-3">Your Rights</h2>
          <p>
            You may contact us at any time to request updates or removal of your information. If you consent to SMS notifications, you may opt out at any time by replying STOP.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
