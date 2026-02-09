'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Icon } from '@iconify/react';
import { useModal } from '@/context/ModalContext';

export default function Navigation() {
    const { openModal } = useModal();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [mobileExpandedSection, setMobileExpandedSection] = useState<'appliance' | 'home' | null>(null);
    const pathname = usePathname();
    const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const scrollPositionRef = useRef<number>(0);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            // Save current scroll position using native scroll
            const savedScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
            scrollPositionRef.current = savedScrollY;
            
            const html = document.documentElement;
            const body = document.body;
            body.style.position = 'fixed';
            body.style.top = `-${savedScrollY}px`;
            body.style.width = '100%';
            body.style.overflow = 'hidden';
            html.style.overflow = 'hidden';
        } else {
            // Restore scroll position synchronously to prevent jump
            const savedScrollY = scrollPositionRef.current;
            const html = document.documentElement;
            const body = document.body;
            
            // Temporarily disable smooth scrolling
            const originalScrollBehavior = html.style.scrollBehavior;
            html.style.scrollBehavior = 'auto';
            
            // Remove fixed positioning
            body.style.position = '';
            body.style.top = '';
            body.style.width = '';
            body.style.overflow = '';
            html.style.overflow = '';
            
            // Restore scroll position using native methods
            html.scrollTop = savedScrollY;
            window.scrollTo(0, savedScrollY);
            html.style.scrollBehavior = originalScrollBehavior;
        }
        return () => {
            const html = document.documentElement;
            const body = document.body;
            body.style.position = '';
            body.style.top = '';
            body.style.width = '';
            body.style.overflow = '';
            html.style.overflow = '';
        };
    }, [isMenuOpen]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        setMobileExpandedSection(null);
    };

    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (pathname === '/') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };


    const handleMouseEnter = (menu: string) => {
        if (dropdownTimeoutRef.current) {
            clearTimeout(dropdownTimeoutRef.current);
        }
        setActiveDropdown(menu);
    };

    const handleMouseLeave = () => {
        dropdownTimeoutRef.current = setTimeout(() => {
            setActiveDropdown(null);
        }, 300); // Small delay to prevent flickering
    };

    // Navigation Data
    const applianceRepairLinks = [
        { name: "Dishwasher", href: "/dishwasher" },
        { name: "Refrigerator", href: "/refrigerator" },
        { name: "Microwave", href: "/microwave" },
        { name: "Wine Cellar", href: "/wine-cellar" },
        { name: "Dryer", href: "/dryer" },
        { name: "Oven", href: "/oven" },
        { name: "Range", href: "/range" },
        { name: "Garbage Disposal", href: "/garbage-disposal" },
        { name: "Freezer", href: "/freezer" },
        { name: "Ice Maker", href: "/ice-maker" },
        { name: "Washer", href: "/washer" },
        { name: "Dryer Vent", href: "/dryer-vent" },
        { name: "Cooktop", href: "/cooktop" },
        { name: "Stove", href: "/stove" }
    ];

    // Split into columns for desktop
    const midPoint = Math.ceil(applianceRepairLinks.length / 2);
    const applianceCol1 = applianceRepairLinks.slice(0, midPoint);
    const applianceCol2 = applianceRepairLinks.slice(midPoint);

    const homeServicesLinks = [
        { name: "Window Washing", href: "/window-washing" },
        { name: "Roof Power Washing", href: "/roof-power-washing" },
        { name: "Building Power Washing", href: "/building-power-washing" },
        { name: "Power Washing Backyard", href: "/power-washing-backyard" },
        { name: "Solar Panel Cleaning", href: "/solar-panel-cleaning" },
        { name: "Christmas Lights", href: "/christmas-lights-installation" },
        { name: "Permanent Lights", href: "/permanent-lights-installation" },
        { name: "Landscape Lights", href: "/landscape-lights-installation" }
    ];

    return (
        <>
            {/* Полоса над шапкой: заливает зазор от верха экрана до начала навбара (z выше шапки, только высота зазора) */}
            <div
                className="fixed top-0 left-0 right-0 h-[calc(max(env(safe-area-inset-top),1.5rem)+3.5rem)] bg-royal-950 z-[51] md:hidden pointer-events-none"
                aria-hidden
            />
            <nav
                className="fixed top-0 left-0 right-0 z-50 flex justify-center px-0 pt-[calc(max(env(safe-area-inset-top),1.5rem)+3.5rem)] md:pt-0 md:px-4 bg-royal-950 md:bg-transparent"
            style={{ paddingLeft: "env(safe-area-inset-left)", paddingRight: "env(safe-area-inset-right)" }}
        >
            <div className="bg-royal-950 md:glass-dark rounded-none md:rounded-full px-4 md:px-6 py-3 flex items-center justify-between gap-2 sm:gap-4 shadow-2xl shadow-royal-950/20 max-w-6xl w-full min-w-0 relative">
                {/* Блюр фона при открытом мобильном меню */}
                {isMenuOpen && (
                    <div
                        className="fixed inset-0 z-0 backdrop-blur-md bg-black/30 md:hidden"
                        onClick={toggleMenu}
                        onKeyDown={(e) => e.key === 'Escape' && toggleMenu()}
                        aria-hidden="true"
                    />
                )}

                <div className="relative z-10 flex items-center justify-between gap-4 w-full min-w-0">
                {/* Logo */}
                <Link href="/" onClick={handleLogoClick} className="flex items-center gap-2 md:gap-3 group z-50 relative shrink-0">
                    <Image
                        src="/media/logo1.webp"
                        alt="Royal Appliance Services Logo"
                        width={40}
                        height={40}
                        className="object-contain md:w-[50px] md:h-[50px]"
                    />
                    <div className="flex flex-col leading-[1.1] min-w-0 shrink">
                        <span className="text-white font-bold tracking-tight text-[10px] min-[360px]:text-xs md:text-sm uppercase truncate">
                            APPLIANCE SERVICES
                        </span>
                        <span className="text-slate-400 text-[9px] min-[360px]:text-[10px] md:text-xs font-medium tracking-wide truncate">
                            & DRYER VENT CLEANING
                        </span>
                    </div>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-4 md:gap-5 lg:gap-6 xl:gap-8 text-xs md:text-sm font-medium text-slate-300">

                    {/* Appliance Repair Dropdown */}
                    <div
                        className="relative group"
                        onMouseEnter={() => handleMouseEnter('appliance')}
                        onMouseLeave={handleMouseLeave}
                    >
                        <button className={`flex items-center gap-1 hover:text-white transition-colors duration-200 py-2 ${activeDropdown === 'appliance' ? 'text-white' : ''}`}>
                            Appliance Repair
                            <Icon icon="solar:alt-arrow-down-linear" className={`text-xs transition-transform duration-300 ease-out ${activeDropdown === 'appliance' ? 'rotate-180' : ''}`} />
                        </button>

                        {activeDropdown === 'appliance' && (
                            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[380px] md:w-[400px] lg:w-[420px] bg-royal-950/95 backdrop-blur-xl border border-white/10 rounded-2xl p-5 md:p-6 shadow-2xl grid grid-cols-2 gap-x-6 md:gap-x-8 gap-y-2 animate-fade-in-up origin-top z-50 max-h-[70vh] overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-white/30">
                                <div className="space-y-2">
                                    {applianceCol1.map((link) => (
                                        <Link key={link.href} href={link.href} className="flex items-center gap-2 text-slate-400 hover:text-service-red transition-colors text-sm">
                                            <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                                <div className="space-y-2">
                                    {applianceCol2.map((link) => (
                                        <Link key={link.href} href={link.href} className="flex items-center gap-2 text-slate-400 hover:text-service-red transition-colors text-sm">
                                            <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Home Services Dropdown */}
                    <div
                        className="relative group"
                        onMouseEnter={() => handleMouseEnter('home')}
                        onMouseLeave={handleMouseLeave}
                    >
                        <button className={`flex items-center gap-1 hover:text-white transition-colors duration-200 py-2 ${activeDropdown === 'home' ? 'text-white' : ''}`}>
                            Home Services
                            <Icon icon="solar:alt-arrow-down-linear" className={`text-xs transition-transform duration-300 ease-out ${activeDropdown === 'home' ? 'rotate-180' : ''}`} />
                        </button>

                        {activeDropdown === 'home' && (
                            <div className="absolute top-full left-0 mt-2 w-[220px] md:w-[240px] lg:w-[260px] bg-royal-950/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-5 shadow-2xl space-y-2 animate-fade-in-up origin-top z-50 max-h-[70vh] overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-white/30">
                                {homeServicesLinks.map((link) => (
                                    <Link key={link.href} href={link.href} className="flex items-center gap-2 text-slate-400 hover:text-service-red transition-colors text-sm">
                                        <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>



                    <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
                    <Link href="/locations" className="hover:text-white transition-colors">Service Areas</Link>
                    <Link href="/aboutus" className="hover:text-white transition-colors">Our Team</Link>
                    <Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-3 md:gap-4 z-50 relative shrink-0">

                    {/* Phone — только иконка */}
                    <a href="tel:9499109931" aria-label="Call Royal Appliance Services at (949) 910-9931" className="text-white md:hidden bg-service-red p-1.5 rounded-full flex items-center justify-center shadow-lg shadow-service-red/20 hover:bg-service-darkred transition-colors">
                        <Icon icon="solar:phone-calling-bold" className="text-base" aria-hidden="true" />
                    </a>
                    <a href="tel:9499109931" aria-label="Call Royal Appliance Services at (949) 910-9931" className="hidden md:flex items-center justify-center text-white bg-service-red p-1.5 rounded-full shadow-lg shadow-service-red/20 hover:bg-service-darkred transition-colors">
                        <Icon icon="solar:phone-calling-linear" className="text-base" aria-hidden="true" />
                    </a>

                    {/* Book Button */}
                    <button
                        onClick={openModal}
                        aria-label="Open booking form to schedule appliance repair service"
                        className="hidden md:flex bg-service-red text-white px-4 md:px-5 py-2 md:py-2.5 rounded-full text-[10px] md:text-xs font-bold tracking-wide hover:bg-service-darkred transition-all shadow-lg shadow-service-red/20 items-center gap-1.5 md:gap-2"
                    >
                        <span>Book Service</span>
                        <Icon icon="solar:arrow-right-linear" className="text-sm" aria-hidden="true" />
                    </button>

                    {/* Burger Button */}
<button
                                onClick={toggleMenu}
                                className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
                                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                            >
                        <Icon icon={isMenuOpen ? "solar:close-circle-bold" : "solar:hamburger-menu-bold"} className="text-2xl" aria-hidden="true" />
                    </button>
                </div>

                {/* Mobile Menu Overlay — сначала разделы, подразделы по нажатию */}
                {isMenuOpen && (
                    <div
                            className="absolute top-full left-0 right-0 mt-2 sm:mt-4 bg-royal-950/95 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col gap-0 shadow-2xl animate-fade-in-up md:hidden origin-top max-h-[min(88vh,calc(100dvh-100px))] overflow-y-auto overflow-x-hidden no-scrollbar min-h-0"
                            style={{ paddingBottom: "max(2rem, calc(1.5rem + env(safe-area-inset-bottom)))" }}
                        >

                        {/* Appliance Repair — плавное раскрытие */}
                        <div className="border-b border-white/5">
                            <button
                                type="button"
                                onClick={() => setMobileExpandedSection((s) => s === 'appliance' ? null : 'appliance')}
                                className="w-full flex items-center justify-between text-left py-3 px-2 text-base sm:text-lg font-medium text-white hover:text-service-red touch-manipulation transition-colors duration-200"
                            >
                                <span>Appliance Repair</span>
                                <Icon icon="solar:alt-arrow-down-linear" className={`text-xl text-slate-400 transition-transform duration-300 ease-out ${mobileExpandedSection === 'appliance' ? 'rotate-180' : ''}`} />
                            </button>
                            <div className={mobileExpandedSection === 'appliance' ? 'grid grid-rows-[1fr]' : 'grid grid-rows-[0fr]'} style={{ transition: 'grid-template-rows 0.35s cubic-bezier(0.4, 0, 0.2, 1)' }}>
                                <div className="overflow-hidden min-h-0 min-w-0">
                                    <div className="grid grid-cols-1 gap-0.5 pb-3 pl-2 pr-2">
                                        {applianceRepairLinks.map((link) => (
                                            <Link key={link.href} href={link.href} onClick={toggleMenu} className="text-sm text-slate-300 hover:text-white py-2 px-2 rounded hover:bg-white/5 transition-colors duration-200">
                                                {link.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Home Services — плавное раскрытие */}
                        <div className="border-b border-white/5">
                            <button
                                type="button"
                                onClick={() => setMobileExpandedSection((s) => s === 'home' ? null : 'home')}
                                className="w-full flex items-center justify-between text-left py-3 px-2 text-base sm:text-lg font-medium text-white hover:text-service-red touch-manipulation transition-colors duration-200"
                            >
                                <span>Home Services</span>
                                <Icon icon="solar:alt-arrow-down-linear" className={`text-xl text-slate-400 transition-transform duration-300 ease-out ${mobileExpandedSection === 'home' ? 'rotate-180' : ''}`} />
                            </button>
                            <div className={mobileExpandedSection === 'home' ? 'grid grid-rows-[1fr]' : 'grid grid-rows-[0fr]'} style={{ transition: 'grid-template-rows 0.35s cubic-bezier(0.4, 0, 0.2, 1)' }}>
                                <div className="overflow-hidden min-h-0 min-w-0">
                                    <div className="grid grid-cols-1 gap-0.5 pb-3 pl-2 pr-2">
                                        {homeServicesLinks.map((link) => (
                                            <Link key={link.href} href={link.href} onClick={toggleMenu} className="text-sm text-slate-300 hover:text-white py-2 px-2 rounded hover:bg-white/5 transition-colors duration-200">
                                                {link.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Прямые ссылки */}
                        <div className="flex flex-col gap-0">
                            <Link href="/pricing" onClick={toggleMenu} className="text-base sm:text-lg font-medium text-white hover:text-service-red py-3 px-2 border-b border-white/5 touch-manipulation transition-colors duration-200">Pricing</Link>
                            <Link href="/locations" onClick={toggleMenu} className="text-base sm:text-lg font-medium text-white hover:text-service-red py-3 px-2 border-b border-white/5 touch-manipulation transition-colors duration-200">Service Areas</Link>
                            <Link href="/aboutus" onClick={toggleMenu} className="text-base sm:text-lg font-medium text-white hover:text-service-red py-3 px-2 border-b border-white/5 touch-manipulation transition-colors duration-200">Our Team</Link>
                            <Link href="/gallery" onClick={toggleMenu} className="text-base sm:text-lg font-medium text-white hover:text-service-red py-3 px-2 border-b border-white/5 touch-manipulation transition-colors duration-200">Gallery</Link>
                        </div>

                        <div className="flex flex-col gap-3 sm:gap-4 mt-5 pt-4 pb-1">
                            <a href="tel:9499109931" className="w-full bg-white text-royal-950 py-3 sm:py-3.5 rounded-lg sm:rounded-xl font-bold flex items-center justify-center gap-2 touch-manipulation active:scale-[0.98] transition-transform duration-200 ease-out min-h-[48px]">
                                <Icon icon="solar:phone-calling-bold" className="text-lg sm:text-xl text-service-red" />
                                <span className="text-sm sm:text-base">(949) 910-9931</span>
                            </a>
                            <button
                                onClick={() => { toggleMenu(); openModal(); }}
                                className="w-full bg-service-red text-white py-3 sm:py-3.5 rounded-lg sm:rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-service-red/20 touch-manipulation active:scale-[0.98] transition-transform duration-200 ease-out min-h-[48px]"
                            >
                                <span className="text-sm sm:text-base">Book Service</span>
                                <Icon icon="solar:arrow-right-linear" className="text-base sm:text-lg" />
                            </button>
                        </div>
                    </div>
                )}
                </div>
            </div>
        </nav>
        </>
    );
}
