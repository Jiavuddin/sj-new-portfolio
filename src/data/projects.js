// Single source of truth for project cards, project detail pages and static
// route generation. `id` is used in the URL (/projects/<id>) to keep links
// from the previous version of the site working.
const projects = [
    {
        id: 0,
        title: "Tourism",
        alt: "Tourism Website",
        src: "Tourism",
        desc: "Unveil the world's wonders, where exploration has no bounds.",
        about: "Step into Tourism, your portal to extraordinary adventures, unlocking dream destinations effortlessly. Enhance your travel experience with seamless tools and abundant resources, embarking on an enriching exploration.",
        techDetails: [
            "Crafted a visually captivating and responsive website by integrating HTML, CSS, and Bootstrap.",
            "Enhanced design dynamics with Bootstrap's grid system and Carousel components, amplifying visual engagement.",
            "Elevated user experience by implementing jQuery and JavaScript, delivering seamless interactivity and client-side navigation.",
        ],
        techUsed: [
            "HTML",
            "CSS",
            "Bootstrap",
            "jQuery",
            "JavaScript"
        ],
        url: "https://sj-tourism.vercel.app/",
        githubUrl: "https://github.com/Jiavuddin/Tourism"
    },
    {
        id: 1,
        title: "VR",
        alt: "VR Website",
        src: "VR",
        desc: "Transcend into boundless realities, embracing every experience.",
        about: "Step beyond reality into a world of boundless possibilities on our VR website. Elevate your senses with immersive experiences that redefine what's possible. Innovation meets imagination – welcome to a new era of virtual exploration.",
        techDetails: [
            "Constructed an immersive VR website using HTML, CSS, and Bootstrap, ensuring a captivating and responsive interface.",
            "Employed Bootstrap elements such as the Navbar and Grid System, elevating the website's design and interactivity.",
            "Incorporated jQuery for interactive carousel functionality, while leveraging JavaScript to manage dynamic navigation and highlight navigation items on the Navbar.",
        ],
        techUsed: [
            "HTML",
            "CSS",
            "Bootstrap",
            "jQuery",
            "JavaScript"
        ],
        url: "https://sj-vr.vercel.app/",
        githubUrl: "https://github.com/Jiavuddin/Responsive-websites/tree/main/VR"
    },
    {
        id: 2,
        title: "Ecommerce",
        alt: "Ecommerce Website",
        src: "Ecommerce",
        desc: "Unlock desires, the world is your choice.",
        techDetails: [
            "Engineered an E-commerce application using HTML, CSS, and Bootstrap elements like Navbar, Carousel, Modal, and the Grid System, ensuring a dynamic and responsive user interface.",
            "Leveraged jQuery to facilitate carousel transitions, enhancing the visual experience and user engagement.",
            "Implemented JavaScript to enable seamless navigation with the Navbar, highlighting active navigation items and ensuring an intuitive browsing experience for users.",
        ],
        techUsed: [
            "HTML",
            "CSS",
            "Bootstrap",
            "jQuery",
            "JavaScript"
        ],
        url: "https://sj-ecom.vercel.app/",
        githubUrl: "https://github.com/Jiavuddin/Responsive-websites/tree/main/Ecommerce"
    },
    {
        id: 3,
        title: "Food Munch",
        alt: "Food Munch Website",
        src: "FoodMunch",
        desc: "Savor every flavor, a delight worth relishing.",
        techDetails: [
            "Crafted the Food Munch restaurant app with a blend of HTML, CSS, and a range of Bootstrap components like the Navbar, Modal, and Grid System, for an inviting and responsive user interface.",
            "Employed JavaScript to seamlessly handle Navbar navigation, enriching the user experience by emphasizing key navigation items.",
            "Enhanced user interaction by integrating a YouTube video within a modal, offering a range of multimedia content for a more immersive user experience."
        ],
        techUsed: [
            "HTML",
            "CSS",
            "Bootstrap",
            "jQuery",
            "JavaScript"
        ],
        url: "https://sj-foodmunch.vercel.app/",
        githubUrl: "https://github.com/Jiavuddin/responsive-websites/tree/main/FoodMunch"
    },
    {
        id: 4,
        title: "Nxt Trendz",
        alt: "Nxt Trendz Website",
        src: "NxtTrendz",
        desc: "Revamp your style, shop trends with flair.",
        about: "Step into NXT Trendz, where seamless style innovation meets curated trends tailored just for you. Redefine your effortlessly chic journey with every unique choice. At NXT Trendz, every purchase goes beyond a statement—it's a reflection of your distinctive style.",
        techDetails: [
            "Engineered Nxt Trendz, an innovative ecommerce app with ReactJS and React Router for a seamless user experience.",
            "Implemented secure JWT Authentication, Protected Routes, and advanced product filtering on the Login and Products pages.",
            "Crafted a user-friendly Cart Page with session storage and context handling for optimal user interaction.",
            "Integrated Logout functionality and a dedicated Not Found Route for a comprehensive ecommerce application."
        ],
        techUsed: [
            "ReactJS",
            "React Router",
            "JWT Authentication",
            "Context API",
            "Responsive Design"
        ],
        url: "https://sj-nxt-trendz.vercel.app/",
        // Public demo logins for the Nxt Trendz practice app (not real accounts)
        projectCreds: [
            {
                heading: 'Prime User',
                username: 'rahul',
                password: 'rahul@2021'
            },
            {
                heading: 'Non-Prime User',
                username: 'raja',
                password: 'raja@2021'
            }
        ],
        githubUrl: "https://github.com/Jiavuddin/Nxt-Trendz"
    },
];

// Returns the project for a URL id ("0".."4"), or undefined
export const getProjectById = (projectId) => {
    const id = Number.parseInt(projectId, 10);
    return projects.find(project => project.id === id);
};

export default projects;
