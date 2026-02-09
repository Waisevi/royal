'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import { BUSINESS } from '@/lib/structured-data';

export default function Footer() {
    return (
        <footer className="bg-royal-950 border-t border-white/5 pt-20 pb-8 text-white relative overflow-hidden" style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}>
            {/* Background Decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-service-red/50 to-transparent"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-service-red/5 blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-royal-800/20 blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr] gap-6 lg:gap-8 xl:gap-10 mb-10 items-start pt-4">

                    {/* Brand & Mission */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="inline-flex items-center gap-4 mb-5 group">
                            <div className="relative">
                                <Image
                                    src="/media/logo1.webp"
                                    alt="Royal Appliance Services Logo"
                                    width={70}
                                    height={70}
                                    className="object-contain transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute -inset-2 bg-service-red/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="text-white font-black tracking-tighter text-xl uppercase">
                                    ROYAL
                                </span>
                                <span className="text-service-red text-[10px] font-black tracking-[0.3em] uppercase">
                                    APPLIANCE
                                </span>
                            </div>
                        </Link>

                        <p className="text-slate-400 text-sm leading-relaxed mb-5 font-medium max-w-xs">
                            Setting the{'\u00A0'}gold standard in appliance engineering across Orange County. Precision repairs, transparent pricing, and royal service since 2015.
                        </p>

                        <div className="flex gap-3">
                            {[
                                { icon: 'mdi:instagram', href: '#' },
                                { icon: 'mdi:facebook', href: '#' },
                                { icon: 'mdi:yelp', href: '#' },
                                { icon: 'solar:letter-bold', href: 'mailto:service@royalapplianceservices.com' }
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href={social.href}
                                    className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-service-red hover:border-service-red transition-all duration-300"
                                >
                                    <Icon icon={social.icon} className="text-xl" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Навигация по разделам главной */}
                    <div className="md:row-start-2 md:col-start-1 lg:row-start-1 lg:col-start-2">
                        <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-[0.2em] flex items-center gap-2">
                            <span className="w-4 h-px bg-service-red"></span>
                            On This Page
                        </h4>
                        <ul className="space-y-2">
                            {[
                                { name: 'Services', href: '/#services' },
                                { name: 'About', href: '/#about' },
                                { name: 'Our Work', href: '/#work' },
                                { name: 'Contact', href: '/#contact' },
                                { name: 'FAQ', href: '/#faq' },
                                { name: 'Book', href: '/#book' },
                                { name: 'Map', href: '/#map' }
                            ].map((link, i) => (
                                <li key={i}>
                                    <Link
                                        href={link.href}
                                        className="block py-1.5 text-slate-400 hover:text-white transition-colors text-sm font-semibold touch-manipulation relative z-10"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Status — справа */}
                    <div className="bg-white/5 border border-white/10 p-5 rounded-2xl relative overflow-hidden group min-w-0 md:row-start-1 md:col-start-2 lg:col-start-3">
                        <div className="absolute top-0 right-0 p-2 opacity-5 group-hover:rotate-12 transition-transform">
                            <Icon icon="solar:shield-user-bold" className="text-4xl text-white" aria-hidden />
                        </div>

                        <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-[0.2em]">Contact Engineering</h4>

                        <div className="space-y-3">
                            <a href="tel:9499109931" className="block group/item">
                                <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-0.5">Direct Line</div>
                                <div className="text-base font-bold text-white group-hover/item:text-service-red transition-colors">
                                    (949) 910-9931
                                </div>
                            </a>

                            <a href={`mailto:${BUSINESS.email}`} className="block group/item">
                                <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-0.5">Email</div>
                                <div className="text-xs font-bold text-white group-hover/item:text-service-red transition-colors break-all">
                                    {BUSINESS.email}
                                </div>
                            </a>

                            <a
                                href="https://www.google.com/maps/search/?api=1&query=58+Pinnacle+Dr,+Lake+Forest,+CA+92630"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block group/item"
                            >
                                <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-0.5">Address</div>
                                <div className="text-xs font-bold text-white group-hover/item:text-service-red transition-colors">
                                    58 Pinnacle Dr, Lake Forest, CA 92630
                                </div>
                            </a>

                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                <div className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 px-2 py-1 rounded-lg">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" aria-hidden></span>
                                    <span className="text-green-500 text-[10px] font-bold uppercase">Standby</span>
                                </div>
                                <div className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 px-2 py-1 rounded-lg">
                                    <Icon icon="solar:shield-check-bold" className="text-green-500 text-xs" aria-hidden />
                                    <span className="text-green-500 text-[10px] font-bold">#{BUSINESS.licenseId}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center text-center md:text-left">
                        <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest">
                            © 2026 ROYAL APPLIANCE SERVICES. ESTABLISHED IN ORANGE COUNTY.
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
                                <Icon icon="solar:shield-check-bold" className="text-green-500 text-xs" />
                                <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider">License #{BUSINESS.licenseId}</span>
                            </div>
                            <div className="flex gap-4">
                                <Link href="/privacy" className="text-[11px] text-slate-500 hover:text-white transition-colors uppercase font-bold tracking-widest">Privacy</Link>
                                <Link href="/terms" className="text-[11px] text-slate-500 hover:text-white transition-colors uppercase font-bold tracking-widest">Terms</Link>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/10 group hover:border-service-red/30 transition-colors">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Crafted by</span>
                        <a href="https://sharconai.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                            <span className="text-service-red font-black text-xs tracking-tighter hover:scale-105 transition-transform">SHARCON</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
