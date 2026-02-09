'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

// Парные фотографии "до-после"
const beforeAfterPairs = [
    {
        before: '/media/gallery/optimized/Dryer before repair 2.webp',
        after: '/media/gallery/optimized/Dryer after repair 2.webp',
        title: 'Dryer Repair',
        description: 'Complete dryer restoration — heating element replacement and thermal fuse repair',
    },
    {
        before: '/media/gallery/optimized/Maytag dryer before the repair .webp',
        after: '/media/gallery/optimized/Maytag after the repair .webp',
        title: 'Maytag Dryer',
        description: 'Professional repair service — restored full functionality',
    },
    {
        before: '/media/gallery/optimized/Samsung dryer before repair .webp',
        after: '/media/gallery/optimized/Samsung dryer after the repair .webp',
        title: 'Samsung Dryer',
        description: 'Expert diagnosis and repair — heating system restoration',
    },
    {
        before: '/media/gallery/optimized/Broken bake oven element .webp',
        after: '/media/gallery/optimized/New bake element installed .webp',
        title: 'Oven Bake Element',
        description: 'Bake element replacement — restored even heating',
    },
];

// Одиночные фотографии
const singleItems = [
    { title: 'Double Oven', desc: 'Out of the cabinet', img: '/media/gallery/optimized/Double oven out of the cabinet .webp' },
    { title: 'Double Oven', desc: 'Complete repair', img: '/media/gallery/optimized/Double oven repair .webp' },
    { title: 'Ice Maker', desc: 'Repair service', img: '/media/gallery/optimized/Icemaker repair .webp' },
    { title: 'Microwave', desc: 'Repair completed', img: '/media/gallery/optimized/Microwave repair .webp' },
    { title: 'Microwave', desc: 'Service work', img: '/media/gallery/optimized/Microwave repair (1).webp' },
    { title: 'Oven', desc: 'Repair service', img: '/media/gallery/optimized/Oven repair.webp' },
    { title: 'Wolf Oven', desc: 'Element replacement', img: '/media/gallery/optimized/Wolf oven  element replacement .webp' },
    { title: 'Fireplace', desc: 'Repair service', img: '/media/gallery/optimized/Fireplace repair (1).webp' },
    { title: 'Fireplace', desc: 'Professional repair', img: '/media/gallery/optimized/Fireplace repair (3).webp' },
    { title: 'Fireplace', desc: 'Restoration work', img: '/media/gallery/optimized/Fireplace repair (4).webp' },
    { title: 'Pressure Washing', desc: 'Building exterior', img: '/media/gallery/optimized/pressure-washing-4.webp' },
    { title: 'Solar Panel', desc: 'Cleaning service', img: '/media/gallery/optimized/solar-panel-3.webp' },
    { title: 'Repair Work', desc: 'Service documentation', img: '/media/gallery/optimized/IMG_3361.webp' },
    { title: 'Repair Work', desc: 'Service documentation', img: '/media/gallery/optimized/IMG_4541.webp' },
    { title: 'Repair Work', desc: 'Service documentation', img: '/media/gallery/optimized/IMG_6931.webp' },
];

interface GalleryProps {
    preview?: boolean;
}

export default function Gallery({ preview = false }: GalleryProps) {
    const displayItems = preview ? singleItems.slice(0, 4) : singleItems;

    return (
        <section id="work" className={`${preview ? 'py-24' : 'pt-24 pb-24'} bg-royal-950 text-white border-t border-royal-800`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl font-bold mb-3 tracking-tight">Recent Repairs</h2>
                        <p className="text-slate-400 max-w-lg font-medium">Documented repair logs from Irvine, Newport Beach, and surrounding{'\u00A0'}areas.</p>
                    </div>
                    <div className="flex gap-2">
                        <span className="bg-royal-800 text-xs px-3 py-1 rounded border border-royal-700 text-slate-300">Residential</span>
                        <span className="bg-royal-800 text-xs px-3 py-1 rounded border border-royal-700 text-slate-300">Commercial</span>
                    </div>
                </div>

                {/* Before/After Pairs Section - только на полной странице */}
                {!preview && beforeAfterPairs.length > 0 && (
                    <div className="mb-16">
                        <h3 className="text-xl font-bold mb-6 text-service-red">Before & After</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 xl:gap-10">
                            {beforeAfterPairs.map((pair, idx) => (
                                <div key={idx} className="bg-royal-900/50 rounded-xl border border-white/5 overflow-hidden">
                                    <div className="grid grid-cols-2 gap-0">
                                        {/* Before */}
                                        <div className="relative aspect-square bg-royal-900 overflow-hidden">
                                            <Image
                                                src={pair.before}
                                                alt={`${pair.title} - Before`}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 50vw, 25vw"
                                            />
                                            <div className="absolute top-2 left-2 bg-service-red px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                                                Before
                                            </div>
                                        </div>
                                        {/* After */}
                                        <div className="relative aspect-square bg-royal-900 overflow-hidden">
                                            <Image
                                                src={pair.after}
                                                alt={`${pair.title} - After`}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 50vw, 25vw"
                                            />
                                            <div className="absolute top-2 right-2 bg-green-600 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                                                After
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <p className="text-service-red text-xs font-bold uppercase tracking-widest mb-1">{pair.title}</p>
                                        <p className="text-sm font-medium text-slate-300">{pair.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Regular Gallery Grid */}
                <div>
                    {!preview && <h3 className="text-xl font-bold mb-6 text-service-red">Repair Gallery</h3>}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-4 lg:gap-5 xl:gap-6">
                        {displayItems.map((item, idx) => (
                            <div key={idx} className="relative aspect-square bg-royal-900 overflow-hidden md:rounded-lg border border-white/5">
                                <Image
                                    src={item.img}
                                    alt={`${item.title} - ${item.desc}`}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 50vw, 25vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                                    <p className="text-[10px] text-service-red font-bold uppercase tracking-widest mb-1">{item.title}</p>
                                    <p className="text-sm font-bold text-white">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Link to full gallery - только в preview режиме */}
                    {preview && (
                        <div className="mt-8 text-center">
                            <Link
                                href="/gallery"
                                aria-label="View full gallery of completed repair work"
                                className="inline-flex items-center gap-2 bg-service-red text-white px-8 py-4 rounded-full font-bold hover:bg-red-600 transition-colors shadow-lg shadow-service-red/30"
                            >
                                View Full Gallery
                                <Icon icon="solar:arrow-right-linear" className="text-lg" aria-hidden="true" />
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
