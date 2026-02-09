/**
 * Structured data (JSON-LD) for SEO: LocalBusiness, Service catalog, FAQ.
 * Single source of truth for organization and schema markup.
 */

export const SITE_URL = 'https://www.royalappliance.com';

export const BUSINESS = {
  name: 'Royal Appliance Services',
  legalName: 'Royal Appliance Services',
  description: "Orange County's premier appliance repair service. Licensed, bonded, and trusted. Factory-certified diagnostics and repair for premium brands. Same-day service, 90-day warranty.",
  telephone: '+19499109931',
  email: 'service@royalapplianceservices.com',
  /** Company address for contact pages */
  address: 'Orange County, CA',
  url: SITE_URL,
  logo: `${SITE_URL}/media/logo1.webp`,
  foundingDate: '2015',
  licenseId: 'A48039',
  areaServed: [
    'Aliso Viejo', 'Anaheim', 'Brea', 'Buena Park', 'Capistrano Beach',
    'Costa Mesa', 'Coto de Caza', 'Cypress', 'Dana Point', 'Foothill Ranch',
    'Fountain Valley', 'Huntington Beach', 'Irvine', 'La Habra', 'Ladera Ranch',
    'Laguna Beach', 'Laguna Hills', 'Laguna Niguel', 'Laguna Woods', 'Lake Forest',
    'Mission Viejo', 'Newport Beach', 'Newport Coast', 'Orange',
    'Rancho Mission Viejo', 'Rancho Santa Margarita', 'San Clemente', 'San Juan Capistrano',
    'Santa Ana', 'Trabuco Canyon', 'Tustin', 'Villa Park', 'Westminster', 'Yorba Linda',
  ] as const,
  /** Opening hours: 8am–8pm daily (adjust if different) */
  openingHours: 'Mo-Su 08:00-20:00',
} as const;

/** Appliance repair services for hasOfferCatalog */
export const APPLIANCE_SERVICES = [
  'Dishwasher Repair', 'Refrigerator Repair', 'Microwave Repair', 'Wine Cellar Repair',
  'Dryer Repair', 'Oven Repair', 'Range Repair', 'Garbage Disposal Repair',
  'Freezer Repair', 'Ice Maker Repair', 'Washer Repair', 'Dryer Vent Cleaning',
  'Cooktop Repair', 'Stove Repair',
] as const;

/** Home services for hasOfferCatalog */
export const HOME_SERVICES = [
  'Window Washing', 'Roof Power Washing', 'Building Power Washing',
  'Power Washing Backyard', 'Solar Panel Cleaning', 'Christmas Lights Installation',
  'Permanent Lights Installation', 'Landscape Lights Installation',
] as const;

/** FAQ items for FAQPage schema (must match content on /faq). Source: royalapplianceservices.com */
export const FAQ_ITEMS = [
  { question: 'How do I schedule an appointment?', answer: 'You can simply call us at 9499109931 or make a request for a call back.' },
  { question: 'What should you expect during the service visit?', answer: 'Our technician will inspect your appliance and will provide the quote as well as advise you for your future steps.' },
  { question: 'Are we fully licensed and insured?', answer: 'Yes, we are. License #A48039.' },
  { question: 'What areas do we cover?', answer: 'All around Orange County.' },
  { question: 'What brands do we service?', answer: 'Subzero, Dcs, Thermador, Gagganeu, Wolf, Cove, GE, Viking, Speedqueen, Electrolux, Frigidaire, Kenmore, Kitchenaid, Maytag, Whirlpool, Amana, Samsung, LG, Jenn-Air, Bosch, GE monogram, Miele, Fisher & Paykel.' },
  { question: 'How many years in business?', answer: '10+ years. All our techs have 3+ years of experience.' },
  { question: 'Is it family owned business?', answer: 'Yes, it is.' },
  { question: 'Am I calling a big company?', answer: 'We are not a big company. Our team has 5 technicians and 1 receptionist.' },
  { question: 'How much is diagnostic & repair cost?', answer: 'Diagnostic fee is 85$ which will be waived with the repair.' },
  { question: 'How long does it take to repair my appliance?', answer: 'Depending on the part availability. Most common parts we have in our trucks or at our local suppliers. In most cases for major repairs, part will have to be picked up from the supplier or ordered.' },
  { question: 'Do I have time to think about the repair and get back?', answer: 'Definitely, yes you do. The quote is good for 30 days. Diagnostic fee that you pay will go towards to the final bill so you will just pay the balance.' },
  { question: 'Will I be charged for diagnostics if part is not longer available by the suppliers?', answer: 'Yes, because we can\'t control suppliers on when they decide to discontinue parts.' },
  { question: 'Do we take deposits?', answer: 'Yes, we do.' },
  { question: 'Do we charge sales taxes on the parts?', answer: 'Yes, we do. For most of the zip codes in OC it is 7.75%.' },
  { question: 'Where do we get the parts?', answer: 'Most of our parts are coming from our local dealers. Only OEM parts.' },
  { question: 'What is the average warranty on the parts?', answer: 'For most of the parts is 90 days. Some repairs up to 1 year.' },
  { question: 'How much is the labor?', answer: 'Depends on the repair, average rate of 165-250.' },
  { question: 'Do we charge hourly?', answer: 'No, we do not.' },
  { question: 'Do we provide warranty repairs?', answer: 'We do not, best option to call the dealer and have authorized company to do the work since it is under warranty.' },
  { question: 'Do we work with new appliance that under 2 years old?', answer: 'We do not. We always recommend to call manufacture to get it done by warranty.' },
  { question: 'Do we provide installation services?', answer: 'We do not.' },
  { question: 'If you have the part, would we install it?', answer: 'Unfortunately, we would not. Simply, because we can\'t provide the warranty for the service.' },
  { question: 'Can I bring my appliance to the shop?', answer: 'We provide only in home services.' },
  { question: 'What appliances we do not service?', answer: 'Hoods, downdrafts, antique appliances, trash compactors, mixers, sewing machines, coffee makers, vacuum cleaners.' },
  { question: 'How long does it take to get the parts if its not in stock?', answer: 'Depending on the suppliers, usually 2-5 business days.' },
  { question: 'Business hours?', answer: 'Scheduling work hours.' },
  { question: 'Payment methods accepted?', answer: 'Check, Credit Card (3.6% processing fee), Cash, Apple Pay, Venmo (2.5% processing fee), Zelle.' },
] as const;

/** LocalBusiness + hasOfferCatalog (services) for root layout */
export function getLocalBusinessJsonLd(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    description: BUSINESS.description,
    url: BUSINESS.url,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    image: BUSINESS.logo,
    logo: BUSINESS.logo,
    foundingDate: BUSINESS.foundingDate,
    areaServed: BUSINESS.areaServed.map((city) => ({
      '@type': 'City',
      name: city,
      addressRegion: 'CA',
      addressCountry: 'US',
    })),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '08:00',
      closes: '20:00',
    },
    priceRange: '$$',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Appliance Repair & Home Services',
      itemListElement: [
        ...APPLIANCE_SERVICES.map((name, i) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name,
          },
          position: i + 1,
        })),
        ...HOME_SERVICES.map((name, i) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name,
          },
          position: APPLIANCE_SERVICES.length + i + 1,
        })),
      ],
    },
  };
}

/** FAQPage schema for /faq */
export function getFaqPageJsonLd(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };
}
