'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';
import Link from 'next/link';

interface BookingFormProps {
    onSuccess?: () => void;
    className?: string;
}

export default function BookingForm({ onSuccess, className = "" }: BookingFormProps) {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('loading');

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            const res = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                setStatus('success');
                (e.target as HTMLFormElement).reset();
                if (onSuccess) {
                    onSuccess();
                }
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <div className={`bg-royal-950/95 backdrop-blur-2xl border border-white/10 p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl shadow-2xl relative overflow-hidden min-w-0 max-w-full ${className}`}>

            {/* Header */}
            <div className="mb-4 sm:mb-5 md:mb-6 text-center">
                <span className="text-service-red font-bold text-[10px] sm:text-xs tracking-widest uppercase mb-1 sm:mb-2 block">Fast Response</span>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-1 sm:mb-2">Request Service</h3>
                <p className="text-slate-400 text-[11px] sm:text-xs md:text-sm">Get a{'\u00A0'}professional technician at your door today.</p>
            </div>

            {status === 'success' ? (
                <div className="text-center py-8 sm:py-12">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                        <Icon icon="solar:check-circle-bold" className="text-3xl sm:text-4xl" />
                    </div>
                    <h4 className="text-xl sm:text-2xl font-bold text-white mb-2">Request Sent!</h4>
                    <p className="text-slate-400 text-sm">We will contact you shortly to confirm.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-3 md:space-y-4">
                    {/* Honeypot Field */}
                    <input type="text" name="website_url" className="hidden" tabIndex={-1} autoComplete="off" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 min-w-0">
                        <div className="min-w-0">
                            <label htmlFor="firstName" className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">Full Name</label>
                            <input id="firstName" name="firstName" placeholder="John Doe" required className="w-full min-w-0 px-3 py-2 sm:py-2.5 bg-royal-900/50 border border-white/10 rounded-lg text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-service-red/50 focus:border-service-red transition-all touch-manipulation box-border" />
                        </div>
                        <div className="min-w-0">
                            <label htmlFor="phone" className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">Phone Number</label>
                            <input id="phone" name="phone" type="tel" placeholder="(555) 000-0000" required className="w-full min-w-0 px-3 py-2 sm:py-2.5 bg-royal-900/50 border border-white/10 rounded-lg text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-service-red/50 focus:border-service-red transition-all touch-manipulation box-border" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 min-w-0">
                        <div className="min-w-0">
                            <label htmlFor="serviceType" className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">Appliance Type</label>
                            <select id="serviceType" name="serviceType" required className="w-full min-w-0 px-3 py-2 sm:py-2.5 bg-royal-900/50 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-service-red/50 focus:border-service-red transition-all appearance-none cursor-pointer touch-manipulation box-border">
                                <option value="" disabled defaultChecked className="bg-royal-950 text-slate-500">Select Type...</option>
                                <option value="Refrigerator" className="bg-royal-950">Refrigerator</option>
                                <option value="Washer" className="bg-royal-950">Washer</option>
                                <option value="Dryer" className="bg-royal-950">Dryer</option>
                                <option value="Dishwasher" className="bg-royal-950">Dishwasher</option>
                                <option value="Oven/Stove" className="bg-royal-950">Oven / Stove</option>
                                <option value="Microwave" className="bg-royal-950">Microwave</option>
                                <option value="Wine Cellar" className="bg-royal-950">Wine Cellar</option>
                                <option value="Garbage Disposal" className="bg-royal-950">Garbage Disposal</option>
                                <option value="Dryer Vent Cleaning" className="bg-royal-950">Dryer Vent Cleaning</option>
                                <option value="Fireplace Repair" className="bg-royal-950">Fireplace Repair</option>
                                <option value="Other" className="bg-royal-950">Other</option>
                            </select>
                        </div>
                        <div className="min-w-0">
                            <label htmlFor="city" className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">City in OC</label>
                            <input id="city" name="city" placeholder="Irvine" required className="w-full min-w-0 px-3 py-2 sm:py-2.5 bg-royal-900/50 border border-white/10 rounded-lg text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-service-red/50 focus:border-service-red transition-all touch-manipulation box-border" />
                        </div>
                    </div>

                    <div className="min-w-0">
                        <label htmlFor="message" className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">Issue Details</label>
                        <textarea id="message" name="message" rows={2} placeholder="Describe the problem (e.g. Fridge not cooling)" className="w-full min-w-0 px-3 py-2 sm:py-2.5 bg-royal-900/50 border border-white/10 rounded-lg text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-service-red/50 focus:border-service-red transition-all resize-none touch-manipulation box-border"></textarea>
                    </div>

                    {/* Strict Compliance Checkboxes - оптимизированы */}
                    <div className="space-y-2 pt-1.5 bg-royal-900/30 p-2.5 sm:p-3 rounded-lg border border-white/5 min-w-0">
                        <label className="flex items-start gap-2 cursor-pointer group touch-manipulation min-w-0">
                            <input type="checkbox" required className="mt-0.5 w-3.5 h-3.5 min-w-[14px] rounded border-slate-600 bg-transparent text-service-red focus:ring-service-red accent-service-red flex-shrink-0" />
                            <span className="text-[9px] sm:text-[10px] text-slate-500 group-hover:text-slate-400 leading-snug transition-colors min-w-0 break-words">
                                I consent to receive non-marketing text messages from Royal Appliance Services about my inquiry, account, and service updates. Message frequency varies. Message & data rates may apply. Reply STOP to opt out.
                            </span>
                        </label>
                        <label className="flex items-start gap-2 cursor-pointer group touch-manipulation min-w-0">
                            <input name="marketingConsent" type="checkbox" required className="mt-0.5 w-3.5 h-3.5 min-w-[14px] rounded border-slate-600 bg-transparent text-service-red focus:ring-service-red accent-service-red flex-shrink-0" />
                            <span className="text-[9px] sm:text-[10px] text-slate-500 group-hover:text-slate-400 leading-snug transition-colors min-w-0 break-words">
                                I consent to receive marketing text messages from Royal Appliance Services at the number provided. Message frequency varies. Message & data rates may apply. Reply STOP to opt out.
                            </span>
                        </label>
                    </div>

                    <div className="pt-1.5">
                        <button disabled={status === 'loading'} type="submit" className="w-full bg-service-red text-white font-bold py-2.5 sm:py-3 rounded-lg hover:bg-service-darkred transition-all shadow-xl shadow-service-red/20 text-sm transform active:scale-[0.98] flex items-center justify-center gap-2 touch-manipulation">
                            {status === 'loading' ? 'Sending Request...' : 'Send Request Now'}
                            {!status && <Icon icon="solar:arrow-right-linear" className="text-base" />}
                        </button>
                        <div className="text-center mt-2 flex flex-wrap items-center justify-center gap-1 min-w-0">
                            <Link href="/privacy" className="text-[9px] sm:text-[10px] text-slate-500 hover:text-white transition-colors break-words">Privacy Policy</Link>
                            <span className="text-slate-600">|</span>
                            <Link href="/terms" className="text-[9px] sm:text-[10px] text-slate-500 hover:text-white transition-colors break-words">Terms of Service</Link>
                        </div>
                    </div>
                </form>
            )}
        </div>
    );
}
