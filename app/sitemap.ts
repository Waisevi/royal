import { MetadataRoute } from 'next';
import { validHomeServices } from '@/lib/home-services-data';

const BASE_URL = 'https://www.royalappliance.com';

const services = [
    "dishwasher", "refrigerator", "microwave", "wine-cellar", "dryer",
    "oven", "range", "garbage-disposal", "freezer", "ice-maker",
    "washer", "dryer-vent", "cooktop", "stove"
];

const corePages = [
    '',
    '/services',
    '/about',
    '/aboutus',
    '/contact-us',
    '/locations',
    '/pricing',
    '/faq',
    '/gallery',
    '/privacy',
    '/terms'
];

export default function sitemap(): MetadataRoute.Sitemap {
    const coreRoutes = corePages.map((route) => ({
        url: `${BASE_URL}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    const serviceRoutes = services.map((service) => ({
        url: `${BASE_URL}/${service}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }));

    const homeRoutes = validHomeServices.map((service) => ({
        url: `${BASE_URL}/${service}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }));

    return [...coreRoutes, ...serviceRoutes, ...homeRoutes];
}
