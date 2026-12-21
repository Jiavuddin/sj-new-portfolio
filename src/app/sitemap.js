import projects from '@/data/projects';
import routingPaths, { getProjectDetailsPath } from '@/utils/constants/routingConstants';
import { SITE_URL } from '@/utils/constants/siteConstants';

// Generated once at build time (required for static export)
export const dynamic = 'force-static';

export default function sitemap() {

    const pages = [
        { path: routingPaths.home, priority: 1 },
        { path: routingPaths.about, priority: 0.8 },
        { path: routingPaths.projects, priority: 0.8 },
        { path: routingPaths.resume, priority: 0.7 },
        { path: routingPaths.contact, priority: 0.6 },
        ...projects.map(project => ({ path: getProjectDetailsPath(project.id), priority: 0.6 })),
    ];

    return pages.map(({ path, priority }) => ({
        url: `${SITE_URL}${path === '/' ? '' : path}`,
        changeFrequency: 'monthly',
        priority,
    }));
}
