'use client';

import dynamic from 'next/dynamic';

// Dynamically import SmoothScroll only in production to avoid HMR issues in dev
const SmoothScroll = dynamic(
  () => import('@/components/SmoothScroll'),
  { 
    ssr: false,
    loading: () => null,
  }
);

export default function SmoothScrollWrapper() {
  // Only render in production - completely skip in dev to avoid HMR issues
  if (process.env.NODE_ENV !== 'production') {
    return null;
  }
  
  return <SmoothScroll />;
}
