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
    title: 'Blog | Rohan Sharma',
    description:
      'Write-ups of things Rohan Sharma built: agent infrastructure, voice AI and developer tools, and what broke along the way.',
  },
  '/resume': {
    title: 'Resume | Rohan Sharma',
    description:
      'Resume of Rohan Sharma: AI Builder at Utkrusht AI, maker of CloakPipe, and previously a founding engineer at MyClone.',
  },
};

export const postTitle = (title: string): string => `${title} | Rohan Sharma`;
