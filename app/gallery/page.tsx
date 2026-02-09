import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Repair Gallery | Before & After | Royal Appliance Services",
  description: "View our completed repair work. Before and after photos of appliance repairs including dryers, ovens, microwaves, and more. Serving Orange County.",
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-slate-50 pt-0">
      <Gallery />
      <Footer />
    </main>
  );
}
