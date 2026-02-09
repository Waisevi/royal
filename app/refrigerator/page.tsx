import type { Metadata } from "next";
import Footer from "@/components/Footer";
import RefrigeratorClient from "./RefrigeratorClient";

export const metadata: Metadata = {
    title: "Expert Refrigerator Repair Orange County | Same Day Service",
    description: "High-end refrigerator repair in Orange County. We service Sub-Zero, Viking, LG, and more. Licensed technicians and 90-day warranty. Book your diagnostic today!",
};

export default function RefrigeratorPage() {
    return (
        <main className="min-h-screen bg-slate-50 pt-0">
            <RefrigeratorClient />
            <Footer />
        </main>
    );
}
