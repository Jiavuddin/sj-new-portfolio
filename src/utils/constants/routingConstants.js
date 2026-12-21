// App Routing Constants
const routingPaths = {
    home: '/',
    mobileNavMenu: '/mobileMenu',
    about: '/about',
    projects: '/projects',
    contact: '/contact',
    resume: '/resume'
};

// Builds the URL of a project's details page
export const getProjectDetailsPath = (projectId) => `${routingPaths.projects}/${projectId}`;

export default routingPaths;
