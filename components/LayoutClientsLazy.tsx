'use client';

import dynamic from 'next/dynamic';

const SmoothScrollWrapper = dynamic(() => import('@/components/SmoothScrollWrapper'), { ssr: false });
const ScrollToTopOnRouteChange = dynamic(() => import('@/components/ScrollToTopOnRouteChange'), { ssr: false });

export default function LayoutClientsLazy() {
  return (
    <>
      <SmoothScrollWrapper />
      <ScrollToTopOnRouteChange />
    </>
  );
}
