'use client';

import { Icon } from '@iconify/react';
import { FAQ_ITEMS } from '@/lib/structured-data';

export default function FAQ() {
    return (
        <div className="space-y-4">
            {FAQ_ITEMS.map(({ question, answer }, i) => (
                <details key={i} className="group bg-white rounded-lg border border-slate-200 open:border-royal-950 open:shadow-lg transition-all">
                    <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-royal-950">
                        {question}
                        <Icon icon="solar:alt-arrow-down-linear" className="group-open:rotate-180 transition-transform text-slate-400" />
                    </summary>
                    <div className="px-6 pb-6 text-slate-500 text-sm leading-relaxed font-medium">
                        {answer}
                    </div>
                </details>
            ))}

            <div className="mt-8 p-6 bg-royal-50 border border-royal-100 rounded-lg flex gap-4">
                <Icon icon="solar:info-circle-linear" className="text-royal-950 text-2xl flex-shrink-0" />
                <p className="text-sm text-royal-950 font-medium">
                    Need urgent help? Call our support line directly at <a href="tel:9499109931" className="font-bold underline decoration-service-red underline-offset-2">(949) 910-9931</a>.
                </p>
            </div>
        </div>
    );
}
