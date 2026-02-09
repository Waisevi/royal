import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Royal Appliance Services | Orange County",
  description: "Meet the experts behind Royal Appliance Services. Family-owned, skilled technicians for refrigerators, washers, dryers, ovens and all major brands.",
};

export default function AboutUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
