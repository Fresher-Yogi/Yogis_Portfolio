import { PROFILE_DATA, PROJECTS } from '@/data/projects';
import { SITE_URL } from '@/lib/site';

export default function StructuredData() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${SITE_URL}/#profilepage`;

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: PROFILE_DATA.fullName,
    alternateName: PROFILE_DATA.brandName,
    jobTitle: PROFILE_DATA.title,
    url: SITE_URL,
    email: `mailto:${PROFILE_DATA.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nainital',
      addressRegion: 'Uttarakhand',
      addressCountry: 'IN',
    },
    sameAs: [PROFILE_DATA.socials.github, PROFILE_DATA.socials.linkedin],
    knowsAbout: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'SCSS',
      'Redux Toolkit',
      'TanStack Query',
      'REST APIs',
      'Responsive Web Design',
    ],
    alumniOf: PROFILE_DATA.education.map((item) => ({
      '@type': 'CollegeOrUniversity',
      name: item.institution,
    })),
  };

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: SITE_URL,
    name: `${PROFILE_DATA.brandName} — ${PROFILE_DATA.title}`,
    description:
      'Portfolio of Yogi Bisht, a frontend developer specializing in React.js, TypeScript, and modular UI architecture.',
    publisher: { '@id': personId },
    inLanguage: 'en',
  };

  const profilePage = {
    '@type': 'ProfilePage',
    '@id': pageId,
    url: SITE_URL,
    name: `${PROFILE_DATA.brandName} — ${PROFILE_DATA.title}`,
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    mainEntity: { '@id': personId },
  };

  const applications = PROJECTS.map((project) => ({
    '@type': 'SoftwareApplication',
    name: project.title,
    description: project.summary,
    applicationCategory: 'WebApplication',
    operatingSystem: 'Any',
    url: project.links.live,
    codeRepository: project.links.github,
    author: { '@id': personId },
    keywords: project.techStack.join(', '),
  }));

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [person, website, profilePage, ...applications],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
