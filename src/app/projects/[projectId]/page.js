import { notFound } from 'next/navigation';
import ProjectDetails from '@/components/ProjectDetails/ProjectDetails';
import projects, { getProjectById } from '@/data/projects';
import { getProjectDetailsPath } from '@/utils/constants/routingConstants';

// Only the projects listed in src/data/projects.js exist; anything else is a 404
export const dynamicParams = false;

// Prerenders one page per project at build time
export function generateStaticParams() {
    return projects.map(project => ({ projectId: String(project.id) }));
}

export async function generateMetadata({ params }) {

    const { projectId } = await params;

    const project = getProjectById(projectId);

    if (!project) return {};

    return {
        title: `${project.title} — Project`,
        description: `${project.desc} Built with ${project.techUsed.join(', ')}.`,
        alternates: {
            canonical: getProjectDetailsPath(project.id),
        },
    };
}

export default async function ProjectDetailsPage({ params }) {

    const { projectId } = await params;

    const project = getProjectById(projectId);

    if (!project) notFound();

    return <ProjectDetails project={project} />;
}
