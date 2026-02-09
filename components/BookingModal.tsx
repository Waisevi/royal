'use client';

import { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import Link from 'next/link';
import { useModal } from '@/context/ModalContext';
import BookingForm from '@/components/BookingForm';

export default function BookingModal() {
    const { isOpen, closeModal } = useModal();
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [isClosing, setIsClosing] = useState(false);
    const scrollPositionRef = useRef<number>(0);

    // Prevent body scroll when modal is open (with mobile support)
    useEffect(() => {
        if (isOpen) {
            // Save current scroll position using native scroll
            const savedScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
            scrollPositionRef.current = savedScrollY;
            
            // Get html element to prevent iOS bounce scroll
            const html = document.documentElement;
            const body = document.body;
            
            // Prevent scroll - use overflow hidden for all devices
            // OverlayScrollbars is overlay, so it won't cause content shift
            body.style.overflow = 'hidden';
            html.style.overflow = 'hidden';
        } else {
            // Restore scroll position synchronously to prevent jump
            const savedScrollY = scrollPositionRef.current;
            const html = document.documentElement;
            const body = document.body;
            const isMobile = window.innerWidth < 768;
            
            // Temporarily disable smooth scrolling
            const originalScrollBehavior = html.style.scrollBehavior;
            html.style.scrollBehavior = 'auto';
            
            // Remove overflow hidden - scroll position is already preserved
            body.style.overflow = '';
            html.style.overflow = '';
            
            // Ensure scroll position is correct
            window.scrollTo({
                top: savedScrollY,
                left: 0,
                behavior: 'auto'
            });
            
            // Restore scroll behavior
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
    }, [isOpen]);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            closeModal();
            setIsClosing(false);
        }, 200);
    };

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
                // Auto close after 3 seconds
                setTimeout(() => {
                    handleClose();
                    setStatus('idle');
                }, 3000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    if (!isOpen && !isClosing) return null;

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-200 ${
                isClosing ? "opacity-0" : "opacity-100"
            }`}
            style={{
                padding: "max(0.5rem, env(safe-area-inset-top)) max(0.5rem, env(safe-area-inset-right)) max(0.5rem, env(safe-area-inset-bottom)) max(0.5rem, env(safe-area-inset-left))",
            }}
            onClick={handleClose}
        >
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-200 ${
                    isClosing ? "opacity-0" : "opacity-100"
                }`}
            />

            {/* Modal Content wrapper — close button outside scroll area for Safari */}
            <div
                className={`relative w-full max-w-lg max-h-[min(90vh,100dvh)] rounded-xl sm:rounded-2xl shadow-2xl flex flex-col min-h-0 ${
                    isClosing ? "animate-fade-out" : "animate-fade-in-up"
                }`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button — зона 44px для тача */}
                <button
                    type="button"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleClose();
                    }}
                    className="absolute top-2 right-2 sm:top-3 sm:right-3 z-[200] min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-400 hover:text-white transition-colors p-2 bg-white/10 hover:bg-white/20 rounded-full touch-manipulation cursor-pointer"
                    style={{ WebkitTapHighlightColor: "transparent" }}
                    aria-label="Close modal"
                >
                    <Icon icon="solar:close-circle-bold" className="text-lg sm:text-xl pointer-events-none" />
                </button>

                <div className="relative bg-royal-950/95 backdrop-blur-2xl border border-white/10 rounded-xl sm:rounded-2xl overflow-y-auto overflow-x-hidden flex-1 min-h-0">
                    <div className="p-0 min-w-0">
                        <BookingForm onSuccess={() => setTimeout(handleClose, 3000)} className="shadow-none border-0 bg-transparent rounded-none" />
                    </div>
                </div>
            </div>
        </div>
    );
}
