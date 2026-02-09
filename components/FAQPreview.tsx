'use client';

import { Icon } from '@iconify/react';
import Link from 'next/link';
import { FAQ_ITEMS } from '@/lib/structured-data';

const TOP_FAQ_COUNT = 5;
const TOP_FAQ_ITEMS = FAQ_ITEMS.slice(0, TOP_FAQ_COUNT);

export default function FAQPreview() {
  return (
    <section id="faq" className="py-20 px-4 bg-gradient-to-br from-slate-50 via-white to-royal-50/40 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-service-red/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-royal-950/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10">
          <span className="inline-block w-12 h-1 rounded-full bg-service-red mb-4" aria-hidden />
          <h2 className="text-3xl font-bold text-royal-950 mb-2">FAQ</h2>
          <p className="text-slate-600 font-medium">Common{'\u00A0'}Questions</p>
        </div>
        <div className="space-y-4">
          {TOP_FAQ_ITEMS.map(({ question, answer }, i) => (
            <details
              key={i}
              className="group bg-white rounded-xl border-2 border-slate-200 shadow-md hover:shadow-lg open:border-transparent open:shadow-xl open:shadow-service-red/10 transition-all relative overflow-hidden"
            >
              {/* Accent stripe */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-service-red opacity-0 group-open:opacity-100 transition-opacity" />
              
              {/* Subtle pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.02)_1px,transparent_1px)] bg-[size:20px_20px] opacity-0 group-open:opacity-100 transition-opacity pointer-events-none" />
              
              <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-royal-950 hover:bg-gradient-to-r hover:from-royal-50/50 hover:to-transparent rounded-xl transition-all list-none [&::-webkit-details-marker]:hidden relative">
                <span className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-service-red/10 text-service-red flex items-center justify-center text-xs font-bold shrink-0 group-open:bg-service-red group-open:text-white transition-all">
                    {i + 1}
                  </span>
                  {question}
                </span>
                <Icon
                  icon="solar:alt-arrow-down-linear"
                  className="group-open:rotate-180 transition-transform text-service-red shrink-0 ml-2 text-xl"
                />
              </summary>
              <div className="px-6 pb-6 pt-0 text-slate-600 text-sm leading-relaxed font-medium border-t border-slate-100 mt-0 pt-5 relative">
                <div className="pl-11">{answer}</div>
              </div>
            </details>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-service-red text-white font-semibold shadow-xl shadow-service-red/30 hover:bg-red-600 hover:shadow-service-red/40 hover:scale-105 transition-all"
          >
            View all questions
            <Icon icon="solar:arrow-right-linear" className="text-lg" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
