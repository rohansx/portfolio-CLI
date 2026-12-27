// Titles and descriptions for search engines and link previews.
// Used by the site and by scripts/prerender.js, which writes each page's HTML.
export const SITE = 'https://rohan.sh';

export const pages = {
  '/': {
    title: 'Rohan Sharma | AI builder: voice AI, agent infrastructure, open source',
    description:
      'Rohan Sharma builds voice AI, agent infrastructure and open-source developer tools. Maker of LeadEcho, CloakPipe and workz.',
  },
  '/blogs': {
    title: 'Writing | Rohan Sharma',
    description:
      'Notes by Rohan Sharma from building software, getting things wrong and following a question a little further than planned.',
  },
  '/resume': {
    title: 'Resume | Rohan Sharma',
    description:
      'Resume of Rohan Sharma: AI Builder at Utkrusht AI, maker of CloakPipe, and previously a founding engineer at MyClone.',
  },
};

export const postTitle = (title: string): string => `${title} | Rohan Sharma`;
