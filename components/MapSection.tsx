'use client';

import { Icon } from '@iconify/react';
import { useState, useEffect, useRef } from 'react';

export default function MapSection() {
    const [shouldLoadMap, setShouldLoadMap] = useState(false);
    const mapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Грузим карту сразу на всех экранах — иначе белый блок даёт «пустоту»
        setShouldLoadMap(true);
    }, []);

    return (
        <section id="map" className="pt-12 sm:pt-16 pb-8 sm:pb-12 bg-white mb-6 sm:mb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
                <div className="text-center mb-10 sm:mb-14">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-royal-950 mb-4">Serving Orange{'\u00A0'}<span className="text-transparent bg-clip-text bg-gradient-to-r from-royal-950 via-royal-700 to-slate-500">County</span></h2>
                    <p className="text-slate-500 max-w-2xl mx-auto">Local technicians stationed across the{'\u00A0'}county for rapid response times.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 xl:gap-12 lg:h-[500px] xl:h-[550px]">
                    {/* List — на мобилке вторым, на lg слева */}
                    <div className="bg-royal-50 p-5 sm:p-8 rounded-2xl overflow-y-auto no-scrollbar border border-royal-100 h-[380px] sm:h-[400px] md:h-[480px] min-h-0 order-2 lg:order-1">
                        <h3 className="text-lg font-bold text-royal-950 mb-4 sm:mb-6 flex items-center gap-2 shrink-0">
                            <Icon icon="solar:map-point-bold" className="text-service-red" />
                            Service Zones
                        </h3>
                        <ul className="space-y-2 sm:space-y-3">
                            {[
                                'Aliso Viejo', 'Anaheim', 'Brea', 'Buena Park', 'Capistrano Beach',
                                'Costa Mesa', 'Coto de Caza', 'Cypress', 'Dana Point', 'Foothill Ranch',
                                'Fountain Valley', 'Huntington Beach', 'Irvine', 'La Habra', 'Ladera Ranch',
                                'Laguna Beach', 'Laguna Hills', 'Laguna Niguel', 'Laguna Woods', 'Lake Forest',
                                'Mission Viejo', 'Newport Beach', 'Newport Coast', 'Orange',
                                'Rancho Mission Viejo', 'Rancho Santa Margarita', 'San Clemente', 'San Juan Capistrano',
                                'Santa Ana', 'Trabuco Canyon', 'Tustin', 'Villa Park', 'Westminster', 'Yorba Linda'
                            ].map((city) => (
                                <li key={city} className="flex items-center justify-between py-2.5 px-3 sm:p-3 bg-white rounded-lg shadow-sm border border-slate-100">
                                    <span className="font-semibold text-slate-800 text-sm sm:text-base">{city}</span>
                                    <Icon icon="solar:check-circle-bold" className="text-green-500 shrink-0" />
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Map Embed — на мобилке первым, на lg справа */}
                    <div ref={mapRef} className="lg:col-span-2 h-[260px] sm:h-[320px] md:h-[500px] bg-slate-200 rounded-2xl overflow-hidden relative shadow-inner order-1 lg:order-2">
                        {shouldLoadMap ? (
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d424146.1029672626!2d-117.91897455!3d33.6845673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dc60ec36712351%3A0x629cf5517865538e!2sOrange%20County%2C%20CA!5e0!3m2!1sen!2sus!4v1707165000000!5m2!1sen!2sus"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="absolute inset-0 w-full h-full"
                                title="Google Maps showing Orange County service area"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
                                <div className="text-slate-400 text-sm">Loading map...</div>
                            </div>
                        )}

                        {/* Floating "Local" badge */}
                        <div className="absolute bottom-6 left-6 flex flex-col gap-2">
                            <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-lg text-xs font-bold text-royal-950 border border-white/20 w-fit">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                    Locally Operated
                                </div>
                            </div>

                            {/* Legend for the Red Line */}
                            <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-lg text-xs font-bold text-royal-950 border border-white/20 w-fit">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 border-2 border-red-500 rounded-sm"></span>
                                    <span>Red Outline = Service Area</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
