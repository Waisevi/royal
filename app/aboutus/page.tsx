'use client';

import { useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import Footer from "@/components/Footer";
import { BUSINESS } from "@/lib/structured-data";
import { useModal } from "@/context/ModalContext";

const STAN_BIO = `Stan is the proud owner of Royal Star Appliance Services, a company he built from the ground up in Orange County. With over 10 years of experience working on all types of appliances, he has dedicated himself to providing top-quality service to the community.

His biggest motivation has always been his family—his wife, daughter, son, and parents—who inspire him to keep growing and striving for success.

Beyond helping customers with expert appliance repairs and dryer vent cleaning, Stan's mission is to create opportunities for his team. He is passionate about providing jobs to skilled technicians, ensuring they can support their families and reach their own goals. Through hard work and dedication, Stan has turned Royal Star Appliance Services into a trusted name in the industry.`;

const GERMAN_BIO = `German is a powerhouse both in the field and in life. As the hardest-working technician on the team, he consistently completes the most jobs and generates the highest revenue, all while maintaining top-tier service quality. Specializing in all appliance brands, German is known for his reliability, efficiency, and dedication to excellence.

Clients love his professionalism, punctuality, and commitment to getting the job done right.

Beyond his technical expertise, German has an impressive background as a professional athlete. He played hockey at a professional level, had a contract with Red Bull, and competed internationally. His discipline, work ethic, and competitive spirit translate seamlessly into his approach to appliance repairs, making him a standout technician in every way.`;

const DAVID_BIO = `David is a highly skilled technician with Royal Star Appliance Services, recognized for his problem-solving mindset, dedication to excellence, and commitment to customer satisfaction. He never leaves a job until the work is completed with 100% accuracy.

In addition to his expertise in appliance repair, David also specializes in home services such as window cleaning, pressure washing, and more—bringing versatility and reliability to every project.

He holds a college degree in Appliance and Electrical Systems from Mariupol, Ukraine, combining strong technical knowledge with years of hands-on experience. Outside of his professional career, David has competed in boxing at the professional level in Ukraine and continues to stay active by playing in a local soccer league. His disciplined, sporty lifestyle reflects the same determination and drive that he brings to his work every day.`;

const DANIEL_BIO = `As the youngest member of the team, Daniel has quickly made a name for himself in the appliance repair industry. With four years of hands-on experience, he specializes in sealed system repairs for LG, Samsung, and many other brands—a rare skill in today's market. Despite his age, Daniel is highly knowledgeable, responsible, and committed to delivering top-quality service.

His dedication to excellent customer care and meticulous workmanship ensures every repair is done right the first time. Whether tackling complex refrigeration issues or general appliance repairs, Daniel is a trusted expert who consistently exceeds expectations.`;

const EDWARD_BIO = `With an engineering degree and extensive technical knowledge, Edward is one of the most skilled technicians on the team. He works on all appliances across all brands, always ready to take on even the most challenging repair cases. Known for his dedication to customer satisfaction, Edward consistently delivers top-notch service, earning the trust and appreciation of clients.

His problem-solving mindset and passion for helping others make him the go-to expert for both routine repairs and seemingly impossible issues. When others say it can't be fixed, Edward finds a way.`;

const ANDREI_BIO = `With nearly 13 years of experience in the HVAC and high-end appliance repair industry, Andrei is a master technician specializing in refrigeration, sealed system repairs, and precision welding. His deep expertise, combined with a creative and problem-solving mindset, allows him to tackle even the most challenging repairs with efficiency and precision.

Known for his dedication to quality workmanship and innovative solutions, Andrei ensures that every job is completed to the highest standard.

In addition to appliance repairs, Andrei provides professional dryer vent cleaning services—an essential maintenance task for every home to improve safety and efficiency. Whether working with luxury appliances, complex refrigeration systems, or ensuring homes are safe from dryer vent hazards, Andrei is the go-to expert for reliable and expert service.`;

const TEAM: { name: string; role: string; image: string; bio: string }[] = [
  { name: "Stan", role: "Owner of Royal Appliance Services", image: "/media/team/stan.webp", bio: STAN_BIO },
  { name: "David", role: "Skilled Technician & Home Services Specialist", image: "/media/team/david.webp", bio: DAVID_BIO },
  { name: "German", role: "Elite Technician & Former Professional Athlete", image: "/media/team/german.webp", bio: GERMAN_BIO },
  { name: "Nick", role: "Certified Technician & Customer Relations Specialist", image: "/media/team/nick.webp", bio: "" },
  { name: "Edward", role: "Highly Skilled Technician with Engineering Background", image: "/media/team/edward.webp", bio: EDWARD_BIO },
  { name: "Andrei", role: "Expert in High-End Appliance Repair & Dryer Vent Cleaning", image: "/media/team/andrei.webp", bio: ANDREI_BIO },
  { name: "Daniel", role: "Skilled Appliance Repair Technician", image: "/media/team/daniel.webp", bio: DANIEL_BIO },
  { name: "Andrei", role: "Senior Technician & Quality Assurance Lead", image: "/media/team/andrei2.webp", bio: "" },
];

const VALUES = [
  { title: "Family-Owned and Operated", text: "We treat our customers like family and offer tailored services with trust and integrity.", icon: "solar:users-group-rounded-bold" },
  { title: "Affordable Appliance Repairs", text: "Competitive pricing and transparent estimates with no hidden fees.", icon: "solar:tag-price-bold" },
  { title: "Expert Appliance Repair", text: "Highly trained technicians for all major brands and models.", icon: "mdi:wrench" },
  { title: "Customer Satisfaction", text: "Your satisfaction is our number one priority on every service call.", icon: "solar:medal-ribbon-star-bold" },
  { title: "Top Quality Parts and Service", text: "We use quality OEM and approved parts for long-lasting performance.", icon: "solar:verified-check-bold" },
] as const;

const WHY_CHOOSE = [
  "Expert technicians for all appliances — from refrigerators to ovens. We work with top brands including Sub-Zero, Viking, Bosch, GE Monogram, and more.",
  "Repair and maintenance — we diagnose and fix issues efficiently and help prevent breakdowns.",
  "Same-day appliance repair to minimize disruption to your home or business.",
  "Certified and reliable technicians trained on the latest technologies.",
  "Serving all major brands — Whirlpool, Samsung, LG, Maytag, KitchenAid, and more.",
] as const;

export default function AboutUsPage() {
  const { openModal } = useModal();
  const [profileMember, setProfileMember] = useState<typeof TEAM[number] | null>(null);

  return (
    <main className="min-h-screen bg-slate-50 pt-0">
      {/* Hero — grid + accent like main Hero */}
      <section className="relative text-white overflow-hidden" style={{ height: '120vh', minHeight: '120vh' }}>
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/media/backgrounds/optimized/our-story-bg.webp"
            alt="Royal Appliance Services team"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-royal-950/90 via-royal-950/80 to-royal-950/90" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] z-[1]" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-royal-950 to-transparent z-[1]" />
        <div className="relative z-10 h-full flex items-center justify-center pt-24 pb-24">
          <div className="max-w-4xl xl:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 text-center">
            <span className="inline-block w-14 h-1 rounded-full bg-service-red mb-6" aria-hidden />
            <p className="text-service-red text-xs font-bold uppercase tracking-[0.2em] mb-4">Orange County</p>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-5">
              The people behind <span className="hero-gradient-text">Royal</span>
            </h1>
            <p className="text-slate-200 text-lg max-w-2xl mx-auto">
              Family-owned, skilled technicians. We don&apos;t just fix appliances — we restore them, and we stand behind every repair.
            </p>
          </div>
        </div>
      </section>

      {/* Team — bento: first card featured, rest with red left stripe */}
      <section className="pt-0 pb-20 px-4">
        <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <span className="inline-block w-10 h-0.5 bg-service-red mb-3" />
              <h2 className="text-2xl md:text-3xl font-bold text-royal-950">Our Royal Team</h2>
              <p className="text-slate-500 font-medium mt-1 max-w-md">Skilled technicians you can trust for every repair.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TEAM.map((member, i) => {
              const { name, role, image } = member;
              return (
                <div
                  key={i}
                  className={`group relative rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:border-royal-200 transition-all duration-300 aspect-[3/4] ${
                    i === 0 ? "md:col-span-2 md:row-span-1 lg:col-span-1" : ""
                  }`}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={image}
                      alt={`${name} - ${role}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  {/* Red accent stripe on hover */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-service-red opacity-0 group-hover:opacity-100 transition-opacity z-10" />

                  {/* Content — positioned at bottom */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                    <div className="relative flex items-start gap-4">
                      {/* Light backdrop only behind text content */}
                      <div className="absolute inset-0 bg-gradient-to-t from-royal-950/70 via-royal-950/50 to-transparent rounded-2xl backdrop-blur-sm" />
                      <div className="relative w-16 h-16 rounded-2xl bg-white/95 backdrop-blur-md flex items-center justify-center text-royal-950 text-2xl font-black border border-white/30 shrink-0 group-hover:bg-service-red group-hover:text-white group-hover:border-service-red transition-all shadow-xl z-10">
                        {name.charAt(0)}
                      </div>
                      <div className="relative min-w-0 flex-1 pt-1 z-10">
                        <h3 className="text-xl font-bold text-white drop-shadow-lg mb-1">{name}</h3>
                        <p className="text-slate-200 text-sm font-medium drop-shadow-md leading-snug">{role}</p>
                        <button
                          type="button"
                          onClick={() => setProfileMember(member)}
                          className="inline-flex items-center gap-1.5 mt-3 text-service-red text-xs font-bold uppercase tracking-wider bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm hover:bg-service-red hover:text-white transition-colors cursor-pointer"
                        >
                          Profile
                          <Icon icon="solar:arrow-right-linear" className="text-sm" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story — split: big year + image feel, text block */}
      <section className="py-20 px-4 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/media/team/team1.webp"
            alt="Royal Appliance Services team"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-royal-950/85 via-royal-950/75 to-royal-950/85" />
        </div>
        
        <div className="relative z-10 max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <span className="inline-block w-10 h-0.5 bg-service-red mb-4" />
                <p className="text-8xl md:text-9xl font-black text-white leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">2015</p>
                <p className="text-white font-bold text-lg mt-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">Year we started</p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Story</h2>
              <div className="space-y-4 text-slate-200 font-medium leading-relaxed">
                <p>
                  Royal Appliance Services was founded in 2015 with a mission to provide high-quality, reliable appliance repair services to homeowners and businesses. As a family-owned company, we are passionate about delivering personalized, professional service that you can rely on. Over the years, we have built a reputation as the go-to experts for appliance repairs, maintenance, and installation.
                </p>
                <p>
                  We specialize in fixing a wide range of appliances, including refrigerators, washers, dryers, dishwashers, ovens, and more. Our certified technicians are skilled in repairing all the top appliance brands such as Samsung, Whirlpool, LG, Maytag, GE, Bosch, and Frigidaire, ensuring that your appliance is in the best hands.
                </p>
                <p>
                  As a trusted appliance repair service provider, we are committed to offering affordable, prompt, and effective solutions, whether you&apos;re dealing with a broken washing machine, a malfunctioning refrigerator, or any other home or commercial appliance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values — zigzag / alternating icon left-right, distinct cards */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block w-10 h-0.5 bg-service-red mb-3" />
          <h2 className="text-2xl md:text-3xl font-bold text-royal-950 mb-2">Our Values</h2>
          <p className="text-slate-500 font-medium mb-12">Trust, transparency, and quality in every repair.</p>

          <div className="space-y-4">
            {VALUES.map(({ title, text, icon }, i) => (
              <div
                key={i}
                className={`flex gap-6 items-start p-6 rounded-2xl border border-slate-200 bg-white hover:border-royal-200 hover:shadow-md transition-all ${
                  i % 2 === 1 ? "sm:flex-row-reverse" : ""
                }`}
              >
                <div className="w-14 h-14 rounded-2xl bg-service-red/10 text-service-red flex items-center justify-center shrink-0">
                  <Icon icon={icon} className="text-2xl" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-royal-950 mb-1">{title}</h3>
                  <p className="text-slate-500 text-sm font-medium">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose — dark band with numbered strips + gradient accent */}
      <section className="relative py-24 px-4 bg-royal-950 text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-service-red/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-royal-800 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-4xl xl:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <span className="inline-block w-10 h-0.5 bg-service-red mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Why Choose Royal Appliance Services?</h2>
          <p className="text-slate-400 font-medium mb-12">Expert repairs, same-day service, certified technicians.</p>

          <div className="space-y-4">
            {WHY_CHOOSE.map((text, i) => (
              <div
                key={i}
                className="flex gap-5 items-start p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <span className="shrink-0 w-10 h-10 rounded-xl bg-service-red flex items-center justify-center text-sm font-black">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-slate-300 font-medium pt-1">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — pill band, our style */}
      <section className="py-24 px-4">
        <div className="max-w-4xl xl:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="rounded-3xl bg-gradient-to-br from-royal-950 to-royal-900 p-10 md:p-14 text-center relative overflow-hidden border border-white/5 shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-service-red/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="relative">
              <span className="inline-block w-12 h-1 rounded-full bg-service-red mb-6" aria-hidden />
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Ready for Service?</h2>
              <p className="text-slate-400 font-medium mb-8">Same-day slots when available. Book online or call.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={openModal}
                  className="inline-flex items-center gap-2 bg-service-red text-white px-8 py-4 rounded-full font-bold hover:bg-red-600 transition-colors shadow-lg shadow-service-red/30"
                >
                  Book Online
                  <Icon icon="solar:arrow-right-linear" className="text-lg" />
                </button>
                <a
                  href="tel:9499109931"
                  className="inline-flex items-center gap-2 text-white font-bold hover:text-service-red transition-colors"
                >
                  <Icon icon="solar:phone-calling-bold" className="text-xl" />
                  (949) 910-9931
                </a>
              </div>
              <p className="mt-6 text-slate-500 text-sm font-medium">
                {BUSINESS.email} · License #{BUSINESS.licenseId}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Profile modal */}
      {profileMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setProfileMember(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-modal-title"
        >
          <div
            className="relative w-full max-w-lg max-h-[85vh] overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 p-5 border-b border-slate-200 bg-white">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-royal-950 text-white flex items-center justify-center text-xl font-black shrink-0">
                  {profileMember.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <h2 id="profile-modal-title" className="text-lg font-bold text-royal-950 truncate">{profileMember.name}</h2>
                  <p className="text-slate-500 text-sm font-medium truncate">{profileMember.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProfileMember(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-royal-950 hover:bg-slate-100 transition-colors"
                aria-label="Close"
              >
                <Icon icon="solar:close-circle-bold" className="text-2xl" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto max-h-[calc(85vh-5rem)]">
              {profileMember.bio ? (
                <div className="text-slate-600 text-sm font-medium leading-relaxed space-y-4">
                  {profileMember.bio
                    .split(/\n\n+/)
                    .map((paragraph, i) => (
                      <p key={i} className="text-indent-[1.5em] first:mt-0 mt-4">
                        {paragraph.trim()}
                      </p>
                    ))}
                </div>
              ) : (
                <p className="text-slate-400 text-sm italic">Profile coming soon.</p>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
