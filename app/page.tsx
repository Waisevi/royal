import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import { BUSINESS } from '@/lib/structured-data';

// Critical above-the-fold: Hero loads immediately
// Below-the-fold components lazy loaded for better FCP/LCP

const Services = dynamic(() => import('@/components/Services'), { ssr: true });
const About = dynamic(() => import('@/components/About'), {
  loading: () => <div className="min-h-[600px] bg-white border-y border-slate-100" aria-hidden />,
});
const Gallery = dynamic(() => import('@/components/Gallery'), {
  loading: () => <div className="min-h-[500px] bg-royal-950 border-t border-royal-800" aria-hidden />,
});
const MapSection = dynamic(() => import('@/components/MapSection'), {
  loading: () => <div className="min-h-[500px] bg-white" aria-hidden />,
});
const ContactInfo = dynamic(() => import('@/components/ContactInfo'), { ssr: true });
const FAQPreview = dynamic(() => import('@/components/FAQPreview'), { ssr: true });
const BookingForm = dynamic(() => import('@/components/BookingForm'), { ssr: true });

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 pt-0">

      {/* 1. Hero */}
      <Hero />

      {/* 2. Services */}
      <Services />

      {/* 4. Why Us (About) - lazy loaded */}
      <About />

      {/* 5. Recent Jobs (Gallery) - lazy loaded */}
      <Gallery preview />

      {/* 6. Contact info */}
      <ContactInfo compact />

      {/* 7. FAQ — 5 common questions */}
      <FAQPreview />

      {/* 8. CTA / Booking Section (before map) */}
      <section id="book" className="py-24 px-4 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 xl:gap-20 items-start">
            <div className="lg:col-span-2">
              <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm sticky top-28">
                <span className="inline-block w-12 h-1 rounded-full bg-service-red mb-6" aria-hidden />
                <h2 className="text-2xl md:text-3xl font-bold text-royal-950 mb-2">Schedule your{'\u00A0'}repair</h2>
                <p className="text-slate-600 text-sm font-medium mb-6">Same-day slots when available. We’ll confirm your window by{'\u00A0'}phone.</p>
                <ul className="space-y-3 mb-6">
                  {[
                    'Same-day & next-day service',
                    '90-day warranty on labor',
                    'Upfront quote — no surprise fees',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 text-sm font-medium">
                      <span className="w-5 h-5 rounded-full bg-service-red/10 text-service-red flex items-center justify-center text-[10px] font-bold flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="tel:9499109931"
                  aria-label="Call Royal Appliance Services at (949) 910-9931"
                  className="group/call flex items-center gap-3 w-full rounded-xl bg-royal-50 border border-royal-100 px-5 py-4 text-royal-950 font-bold hover:bg-service-red hover:text-white hover:border-service-red transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-service-red shrink-0 group-hover/call:bg-white/20 group-hover/call:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                  </span>
                  <span className="text-left">
                    <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Prefer to call?</span>
                    <span className="text-lg">(949) 910-9931</span>
                  </span>
                </a>
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 px-5 py-3.5 bg-gradient-to-br from-green-50/80 via-royal-50/50 to-slate-50 border-2 border-green-500/20 rounded-xl shadow-sm hover:shadow-md hover:border-green-500/30 transition-all">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                          <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 2.18l8 4v8.82c0 4.54-3.07 8.83-7.39 9.82-.21-.05-.42-.11-.61-.18-.19-.07-.38-.15-.56-.24-.18-.09-.35-.19-.51-.3-.16-.11-.31-.23-.45-.36-.14-.13-.27-.27-.39-.42-.12-.15-.23-.31-.33-.48-.1-.17-.19-.35-.27-.54-.08-.19-.15-.39-.21-.59-.06-.2-.11-.41-.15-.62-.04-.21-.07-.43-.09-.65-.02-.22-.03-.44-.03-.66V8.18l8-4z"/>
                        </svg>
                      </div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Licensed & Bonded</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-black text-green-600 tracking-tight">#{BUSINESS.licenseId}</span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs font-semibold text-slate-600">Orange County</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <BookingForm className="bg-royal-950/95" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Map / Service Areas - lazy loaded */}
      <MapSection />

      <Footer />
    </main>
  );
}
