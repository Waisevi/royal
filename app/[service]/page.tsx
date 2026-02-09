import type { Metadata } from "next";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import ServiceReviews from "@/components/ServiceReviews";
import Services from "@/components/Services";
import HomeServicesClient from "@/components/HomeServicesClient";
import HeroBackground from "@/components/HeroBackground";
import HeroContent from "@/components/HeroContent";
import { notFound } from "next/navigation";
import { validHomeServices, homeServicesData } from "@/lib/home-services-data";

const validServices = [
  "dishwasher", "refrigerator", "microwave", "wine-cellar", "dryer",
  "oven", "range", "garbage-disposal", "freezer", "ice-maker",
  "washer", "dryer-vent", "cooktop", "stove"
];

function formatServiceName(slug: string) {
  return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// Маппинг slug → background image для preload
const backgroundImages: Record<string, string> = {
  // Home Services
  'window-washing': '/media/backgrounds/optimized/window-wash-background.webp',
  'roof-power-washing': '/media/backgrounds/optimized/roof-power-washing.webp',
  'building-power-washing': '/media/backgrounds/optimized/building-power-washing.webp',
  'power-washing-backyard': '/media/gallery/optimized/pressure-washing-4.webp',
  'christmas-lights-installation': '/media/backgrounds/optimized/christmas-lights-installation.webp',
  'solar-panel-cleaning': '/media/gallery/optimized/solar-panel-3.webp',
  'landscape-lights-installation': '/media/backgrounds/optimized/landscape-lights-installation.webp',
  'permanent-lights-installation': '/media/backgrounds/optimized/permanent-lights-installation.webp',

  // Appliance Repair Services
  'dishwasher': '/media/backgrounds/optimized/alt.webp',
  'refrigerator': '/media/backgrounds/optimized/alt2.webp',
  'microwave': '/media/backgrounds/optimized/Microwave repair (1).webp',
  'wine-cellar': '/media/backgrounds/optimized/alt.webp',
  'dryer': '/media/backgrounds/optimized/Dryer after repair 2.webp',
  'oven': '/media/backgrounds/optimized/Oven repair.webp',
  'range': '/media/backgrounds/optimized/range.webp',
  'garbage-disposal': '/media/backgrounds/optimized/garbage-disposal.webp',
  'freezer': '/media/backgrounds/optimized/alt2.webp',
  'ice-maker': '/media/backgrounds/optimized/Icemaker repair .webp',
  'washer': '/media/backgrounds/optimized/washer.webp',
  'dryer-vent': '/media/backgrounds/optimized/dryer-vent.webp',
  'cooktop': '/media/backgrounds/optimized/cooktop.webp',
  'stove': '/media/backgrounds/optimized/stove.webp',
};

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service: slug } = await params;
  const backgroundImage = backgroundImages[slug];
  
  if (validHomeServices.includes(slug as any)) {
    const data = homeServicesData[slug];
    if (data) {
      return {
        title: `${data.title} | Royal Home Services Orange County`,
        description: data.description,
        other: backgroundImage ? {
          'preload-image': backgroundImage,
        } : {},
      };
    }
  }
  const serviceName = formatServiceName(slug);
  const applianceBackgroundImage = backgroundImages[slug];
  return {
    title: `${serviceName} Repair & Service | Royal Appliance Services`,
    description: `Expert ${serviceName} repair in Orange County. Licensed technicians, same-day service, and warranty on all work.`,
    other: applianceBackgroundImage ? {
      'preload-image': applianceBackgroundImage,
    } : {},
  };
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service: slug } = await params;
  const backgroundImage = backgroundImages[slug];

  if (validHomeServices.includes(slug as any) && homeServicesData[slug]) {
    const data = homeServicesData[slug];
    return (
      <main className="min-h-screen bg-slate-50 pt-0">
        <div className="pt-24 pb-20 text-center text-white relative overflow-hidden flex items-center" style={{ height: '120vh', minHeight: '120vh' }}>
          {backgroundImage && (
            <HeroBackground src={backgroundImage} alt={`${data.title} background`} />
          )}
          {!backgroundImage && (
            <div className="absolute inset-0 bg-royal-950 z-0" />
          )}
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.15),transparent_40%)] pointer-events-none z-[1]" />
          <HeroContent title={data.title} description={data.description} />
        </div>
        <HomeServicesClient data={data} slug={slug} skipHero />
        <Footer />
      </main>
    );
  }

  if (!validServices.includes(slug)) {
    notFound();
  }

  const serviceName = formatServiceName(slug);
  const applianceBackgroundImage = backgroundImages[slug];
  const applianceDescription = `Professional diagnostics, repair, and maintenance for your ${serviceName.toLowerCase()}.`;

  return (
    <main className="min-h-screen bg-slate-50 pt-0">
      {/* Hero Section with Background Image */}
      <div className="pt-24 pb-20 text-center text-white relative overflow-hidden flex items-center" style={{ height: '120vh', minHeight: '120vh' }}>
        {applianceBackgroundImage && (
          <HeroBackground src={applianceBackgroundImage} alt={`${serviceName} repair background`} />
        )}
        {!applianceBackgroundImage && (
          <div className="absolute inset-0 bg-royal-950 z-0" />
        )}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.15),transparent_40%)] pointer-events-none z-[1]" />
        <HeroContent title={`${serviceName} Service`} description={applianceDescription} />
      </div>

      <ServiceReviews />

      <div className="max-w-7xl mx-auto px-4 pt-0 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-2xl font-bold text-royal-950 mb-4">Expert {serviceName} Repair in Orange County</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Is your {serviceName.toLowerCase()} giving you trouble? At Royal Appliance Services, we understand how inconvenient a broken appliance can be. Our licensed and bonded technicians are trained to diagnose and fix all major brands and models efficiently.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Whether you need a simple part replacement or a complex repair, we use original parts and follow strict manufacturer guidelines to ensure your appliance runs like new again.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-royal-950 mb-6">Common {serviceName} Issues We Fix</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                  <div className="bg-red-50 text-service-red w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold">1</div>
                  <p className="text-slate-600 text-sm font-medium pt-1">Not turning on or starting</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                  <div className="bg-red-50 text-service-red w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold">2</div>
                  <p className="text-slate-600 text-sm font-medium pt-1">Making strange noises</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                  <div className="bg-red-50 text-service-red w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold">3</div>
                  <p className="text-slate-600 text-sm font-medium pt-1">Error codes on display</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                  <div className="bg-red-50 text-service-red w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold">4</div>
                  <p className="text-slate-600 text-sm font-medium pt-1">Performance issues</p>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="bg-royal-950 text-white p-6 rounded-t-2xl">
                <h3 className="text-xl font-bold">Schedule Service</h3>
                <p className="text-slate-400 text-sm mt-1">Get your {serviceName.toLowerCase()} fixed today.</p>
              </div>
              <div className="bg-white p-6 rounded-b-2xl shadow-xl border-x border-b border-slate-200">
                <BookingForm />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Services />
      <Footer />
    </main>
  );
}
