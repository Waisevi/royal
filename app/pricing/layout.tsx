import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Transparent Repair Rates | Royal Appliance",
  description: "Clear appliance repair pricing in Orange County. Standard service from $185, washers & dishwashers, dryers, refrigerators. No hidden fees. Diagnostic applied to repair.",
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
