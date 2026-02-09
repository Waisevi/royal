import type { Metadata } from "next";
import Footer from "@/components/Footer";
import MapSection from "@/components/MapSection";
import LocationsCTA from "@/components/LocationsCTA";

export const metadata: Metadata = {
  title: "Service Areas | Orange County | Royal Appliance",
  description: "We serve all of Orange County: Irvine, Newport Beach, Huntington Beach, Anaheim, Mission Viejo, and more. Local technicians for fast appliance repair.",
};

export default function LocationsPage() {
    return (
        <main className="min-h-screen bg-slate-50 pt-24 sm:pt-28">
            {/* Serving Orange County Section with Map */}
            <MapSection />

            {/* Две кнопки: Book Now (модалка) и звонок */}
            <LocationsCTA />

            <Footer />
        </main>
    );
}
