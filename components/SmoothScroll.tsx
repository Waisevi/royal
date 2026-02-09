'use client';

import { useEffect } from 'react';

export default function SmoothScroll() {
    useEffect(() => {
        // Skip OverlayScrollbars in development to avoid HMR issues
        if (process.env.NODE_ENV === 'development') {
            return;
        }

        // Defer OverlayScrollbars loading to improve initial page load
        // Load only after page is interactive
        const loadOverlayScrollbars = () => {
            if (typeof window === 'undefined') return;
            
            // Check if user is on desktop (where we need OverlayScrollbars)
            const isDesktop = window.innerWidth >= 768;
            if (!isDesktop) return;

            // Load CSS via link tag (TypeScript-safe)
            // Using CDN for reliable CSS loading without TypeScript issues
            const linkId = 'overlayscrollbars-css';
            if (!document.getElementById(linkId)) {
                const link = document.createElement('link');
                link.id = linkId;
                link.rel = 'stylesheet';
                link.href = 'https://cdn.jsdelivr.net/npm/overlayscrollbars@2.14.0/styles/overlayscrollbars.css';
                link.crossOrigin = 'anonymous';
                document.head.appendChild(link);
            }

            // Load OverlayScrollbars asynchronously after page is interactive
            import('overlayscrollbars').then(({ OverlayScrollbars }) => {
                const osInstance = OverlayScrollbars(document.body, {
                    scrollbars: {
                        theme: 'os-theme-dark',
                        autoHide: 'move',
                        clickScroll: true,
                    },
                    overflow: {
                        x: 'hidden',
                    },
                });

                return () => {
                    if (osInstance) {
                        osInstance.destroy();
                    }
                };
            }).catch((error) => {
                // Silently fail if OverlayScrollbars can't be loaded
                console.warn('OverlayScrollbars loading failed:', error);
            });
        };

        // Wait for page to be interactive before loading OverlayScrollbars
        if (document.readyState === 'complete') {
            // Use requestIdleCallback if available, otherwise setTimeout
            if ('requestIdleCallback' in window) {
                requestIdleCallback(loadOverlayScrollbars, { timeout: 2000 });
            } else {
                setTimeout(loadOverlayScrollbars, 100);
            }
        } else {
            window.addEventListener('load', () => {
                if ('requestIdleCallback' in window) {
                    requestIdleCallback(loadOverlayScrollbars, { timeout: 2000 });
                } else {
                    setTimeout(loadOverlayScrollbars, 100);
                }
            });
        }
    }, []);

    return null;
}
