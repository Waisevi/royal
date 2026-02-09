'use client';

import { Icon } from '@iconify/react';
import Image from 'next/image';
import { useModal } from '@/context/ModalContext';
import ServiceReviews from "@/components/ServiceReviews";
import BookingForm from "@/components/BookingForm";

interface ServiceData {
    title: string;
    description: string;
    subDescription: string;
    duration: string;
    pricing: {
        label: string;
        value: string;
        note?: string;
    }[];
    process: {
        title: string;
        icon: string;
        text: string;
    }[];
    highlights: string[];
}

// Маппинг slug → background image
const backgroundImages: Record<string, string> = {
    'window-washing': '/media/backgrounds/optimized/window-wash-background.webp',
    'roof-power-washing': '/media/backgrounds/optimized/roof-power-washing.webp',
    'building-power-washing': '/media/backgrounds/optimized/building-power-washing.webp',
    'power-washing-backyard': '/media/gallery/optimized/pressure-washing-4.webp',
    'christmas-lights-installation': '/media/backgrounds/optimized/christmas-lights-installation.webp',
    'solar-panel-cleaning': '/media/gallery/optimized/solar-panel-3.webp',
    'landscape-lights-installation': '/media/backgrounds/optimized/landscape-lights-installation.webp',
    'permanent-lights-installation': '/media/backgrounds/optimized/permanent-lights-installation.webp',
};

// Маппинг slug → видео файлы с названиями
const serviceVideos: Record<string, Array<{ src: string; title: string }>> = {
    'window-washing': [
        { src: '/media/videos/Window wash 1.mp4', title: 'Exterior Window Cleaning' },
        { src: '/media/videos/Window wash.mp4', title: 'Interior Window Washing' },
    ],
    'roof-power-washing': [
        { src: '/media/videos/Roof power wash 1.mp4', title: 'Roof Assessment & Treatment' },
        { src: '/media/videos/Roof power wash 2.mp4', title: 'Precision Power Washing' },
    ],
    'building-power-washing': [
        { src: '/media/videos/building-power-washing-1.mp4', title: 'Surface Preparation' },
        { src: '/media/videos/building-power-washing-2.mp4', title: 'Professional Soft Wash' },
    ],
    'power-washing-backyard': [
        { src: '/media/videos/Pressure washing 1.mp4', title: 'Driveway Cleaning' },
        { src: '/media/videos/Pressure washing 2.mp4', title: 'Patio Power Washing' },
        { src: '/media/videos/Pressure washing 3.mp4', title: 'Backyard Deep Clean' },
    ],
    'christmas-lights-installation': [
        { src: '/media/videos/Christmas light installation .mp4', title: 'Design & Planning' },
        { src: '/media/videos/Christmas light installation 2.mp4', title: 'Expert Installation' },
    ],
    'permanent-lights-installation': [
        { src: '/media/videos/Permanent lights installation .mp4', title: 'Architecture Integration' },
        { src: '/media/videos/Permanent lights installation (1).mp4', title: 'System Setup & Testing' },
    ],
    'solar-panel-cleaning': [
        { src: '/media/videos/Solar panel cleaning .mp4', title: 'Panel Assessment' },
        { src: '/media/videos/Solar panel cleaning 2.mp4', title: 'Deionized Water Cleaning' },
    ],
    'landscape-lights-installation': [], // Нет видео для этого сервиса
};

export default function HomeServicesClient({ data, slug, skipHero }: { data: ServiceData; slug: string; skipHero?: boolean }) {
    const { openModal } = useModal();
    const videos = serviceVideos[slug] || [];

    return (
        <>
            {!skipHero && (
                <>
                    {/* Hero — same as dishwasher */}
                    <div className="py-20 text-center text-white relative overflow-hidden flex items-center" style={{ height: '120vh', minHeight: '120vh' }}>
                        {/* Background Image */}
                        {backgroundImages[slug] && (
                            <div className="absolute inset-0 z-0">
                                <Image
                                    src={backgroundImages[slug]}
                                    alt={`${data.title} background`}
                                    fill
                                    className="object-cover"
                                    sizes="100vw"
                                    priority
                                    fetchPriority="high"
                                    quality={85}
                                />
                                {/* Dark overlay for text readability */}
                                <div className="absolute inset-0 bg-gradient-to-b from-royal-950/90 via-royal-950/80 to-royal-950/90" />
                            </div>
                        )}
                        {!backgroundImages[slug] && (
                            <div className="absolute inset-0 bg-royal-950 z-0" />
                        )}
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.15),transparent_40%)] pointer-events-none z-[1]" />
                        <div className="relative z-10 max-w-4xl mx-auto px-4">
                            <h1 className="text-5xl md:text-6xl font-bold mb-4">
                                {data.title.includes(' ') ? (
                                  <>
                                    {data.title.split(' ').slice(0, -1).join(' ')}{' '}
                                    <span className="hero-gradient-text">{data.title.split(' ').slice(-1)[0]}</span>
                                  </>
                                ) : (
                                  <span className="hero-gradient-text">{data.title}</span>
                                )}
                            </h1>
                            <p className="text-slate-400 text-xl mb-6">
                                {data.description}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a href="tel:9499109931" aria-label="Call Royal Appliance Services at (949) 910-9931" className="bg-service-red text-white px-8 py-4 rounded-full text-base font-bold tracking-wide hover:bg-service-darkred transition-all shadow-lg flex items-center justify-center gap-2">
                                    <Icon icon="solar:phone-calling-bold" width={20} height={20} aria-hidden="true" />
                                    <span>Call Now</span>
                                </a>
                                <button onClick={openModal} aria-label="Open booking form to schedule appliance repair service" className="bg-white text-royal-950 px-8 py-4 rounded-full text-base font-bold tracking-wide hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                                    <Icon icon="solar:calendar-date-bold" width={20} height={20} className="text-service-red" aria-hidden="true" />
                                    <span>Book Service</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}

            <ServiceReviews />

            {/* Main content — same grid and card style as dishwasher */}
            <section className="pt-0 pb-16 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        {/* Overview — white card like dishwasher intro */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Professional {data.title} in Orange County</h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                {data.subDescription}
                            </p>
                            <div className="flex flex-wrap gap-6 mt-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-royal-50 border border-royal-100 flex items-center justify-center">
                                        <Icon icon="solar:clock-circle-bold" className="text-service-red text-2xl" />
                                    </div>
                                    <div>
                                        <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-0.5">Duration</div>
                                        <div className="text-royal-950 font-bold">{data.duration}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-royal-50 border border-royal-100 flex items-center justify-center">
                                        <Icon icon="solar:tag-price-bold" className="text-service-red text-2xl" />
                                    </div>
                                    <div>
                                        <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-0.5">Pricing</div>
                                        <div className="text-royal-950 font-bold">From {data.pricing[0].value}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Service in Action — videos */}
                        {videos.length > 0 && (
                            <div className="mb-8">
                                <h2 className="text-3xl font-bold text-royal-950 mb-2">Service in Action</h2>
                                <p className="text-slate-500 font-medium mb-6">Watch our precision engineering tackle real-world home challenges.</p>
                                <div className={`grid grid-cols-1 ${videos.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-6`}>
                                    {videos.map((video, i) => (
                                        <div key={i} className="bg-royal-950 rounded-2xl relative overflow-hidden group shadow-xl border border-slate-200 hover:shadow-2xl transition-shadow">
                                            <video
                                                src={video.src}
                                                className="w-full h-auto rounded-2xl"
                                                controls
                                                preload="none"
                                                playsInline
                                            >
                                                Your browser does not support the video tag.
                                            </video>
                                            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-royal-950/90 via-royal-950/60 to-transparent pointer-events-none rounded-b-2xl">
                                                <div className="text-white font-bold text-sm tracking-wide">
                                                    {video.title}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Process — same heading + list style as dishwasher problems */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                            <h2 className="text-3xl font-bold text-royal-950 mb-6">Our Proven Process</h2>
                            <p className="text-slate-600 mb-8">
                                How we ensure a seamless and satisfying experience from start to finish.
                            </p>
                            <div className="space-y-8">
                                {data.process.map((step, idx) => (
                                    <div key={idx}>
                                        <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-service-red/20">
                                            <Icon icon={step.icon as any} className="text-service-red text-3xl shrink-0" />
                                            <h3 className="text-xl font-bold text-royal-950">{step.title}</h3>
                                        </div>
                                        <p className="text-slate-600 leading-relaxed ml-0 md:ml-0">{step.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Pricing — dark card, more visual */}
                        <div className="bg-royal-950 text-white rounded-2xl p-8 md:p-10 relative overflow-hidden shadow-xl border border-white/5 mb-8">
                            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                                <Icon icon="solar:bill-list-bold" className="text-8xl text-white" />
                            </div>
                            <h2 className="text-3xl font-bold mb-6 relative z-10">Transparent Pricing</h2>
                            <div className="space-y-4 relative z-10">
                                {data.pricing.map((p, idx) => (
                                    <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                                        <div>
                                            <div className="font-bold text-lg mb-0.5">{p.label}</div>
                                            {p.note && <p className="text-slate-400 text-sm font-medium">{p.note}</p>}
                                        </div>
                                        <div className="text-service-red font-black text-xl tracking-tight shrink-0">{p.value}</div>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-6 text-slate-400 text-xs font-medium text-center italic relative z-10">
                                *Every quote is customized to your property&apos;s specific needs. Final price provided after on-site assessment.
                            </p>
                        </div>

                        {/* Trust block — same as dishwasher */}
                        <div className="bg-gradient-to-br from-royal-950 to-royal-900 p-8 rounded-2xl shadow-lg text-white mt-8">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Icon icon="solar:verified-check-bold" className="text-service-red text-3xl" />
                                Why Choose Royal Appliance Services?
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:shield-check-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Licensed & Bonded</h4>
                                        <p className="text-slate-300 text-sm">Fully insured technicians you can trust</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:clock-circle-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">Same-Day Service</h4>
                                        <p className="text-slate-300 text-sm">Fast response when you need it most</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:medal-ribbon-star-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">90-Day Warranty</h4>
                                        <p className="text-slate-300 text-sm">Quality work backed by our guarantee</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Icon icon="solar:star-bold" className="text-service-red text-2xl mt-1" />
                                    <div>
                                        <h4 className="font-bold mb-1">5-Star Reviews</h4>
                                        <p className="text-slate-300 text-sm">Trusted by hundreds of OC families</p>
                                    </div>
                                </div>
                            </div>
                            {/* Service-specific highlights as bullets */}
                            <ul className="mt-6 pt-6 border-t border-white/10 space-y-2">
                                {data.highlights.map((item, i) => (
                                    <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                                        <span className="w-1.5 h-1.5 bg-service-red rounded-full" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Sidebar — same as dishwasher */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-32">
                            <BookingForm />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
