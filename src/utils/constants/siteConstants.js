// Site-wide constants

export const SITE_URL = 'https://jiavuddin.com';

export const SITE_NAME = 'Syed Jiavuddin';

export const SITE_DESCRIPTION =
    'Portfolio of Syed Jiavuddin — Lead Engineer specialising in React.js, Next.js and Redux Toolkit, building fast, accessible frontend applications.';

// Duration of the intro loader animation (matches the Loader component timings)
export const LOADER_DURATION_MS = 8000;

// Session storage keys
export const STORAGE_KEYS = {
    theme: 'Theme',
    mobileMenuFrom: 'MobileMenuFrom',
};

// Social profiles shown in the footer
export const SOCIAL_LINKS = {
    linkedin: 'https://www.linkedin.com/in/jiavuddin-syed/',
    github: 'https://github.com/Jiavuddin',
    leetcode: 'https://leetcode.com/SyedJiavuddin/',
    gitlab: 'https://gitlab.com/syed.jiavuddin99',
    youtube: 'https://www.youtube.com/@JoyBoy6823',
};

export const CONTACT_EMAIL = 'syed.jiavuddin99@gmail.com';

// Resume files (public/assets/Resume)
export const RESUME = {
    pdf: '/assets/Resume/Syed-Jiavuddin-Resume.pdf',
    preview: '/assets/Resume/Syed-Jiavuddin-Resume.png',
    downloadName: 'Syed-Jiavuddin-Resume.pdf',
    viewUrl: 'https://drive.google.com/file/d/1otKRP0pZ95v0kaRlJH-ac7KygVoCLofI/view?usp=sharing',
};

// EmailJS identifiers. These are designed to be public (EmailJS is called from
// the browser); restrict allowed origins in the EmailJS dashboard.
// Never put secret API keys here — everything in this file ships to the browser.
export const EMAILJS = {
    serviceId: 'service_115gbis',
    templateId: 'template_g27bwmi',
    publicKey: 'f4zrte3jDpvAWBo3h',
};
