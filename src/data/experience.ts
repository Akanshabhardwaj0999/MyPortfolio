import type { ExperienceItem } from '../types'

export const experience: ExperienceItem[] = [
  {
    id: 'infoaxon',
    company: 'InfoAxon Technologies Private Limited',
    role: 'Solution Developer',
    type: 'Full-time',
    start: '2024-11-01',
    end: null,
    summary:
      'Building and maintaining enterprise insurance journeys on Liferay DXP with React Client Extensions, for two major insurance clients.',
    projects: [
      { name: 'MIBL', description: 'Mahindra Insurance Brokers Limited (PayBima)', url: 'https://www.paybima.com/' },
      { name: 'INLIC', description: 'IndusInd Nippon Life Insurance', url: 'https://www.indusindnipponlife.com/' },
    ],
    highlights: [
      'Developed and maintained enterprise-level insurance application journeys.',
      'Built React Client Extensions integrated with Liferay DXP.',
      'Created reusable React components and shared modules.',
      'Implemented dynamic forms, validations and interactive workflows.',
      'Integrated REST APIs and managed application state with Redux Toolkit.',
      'Owned debugging, testing, root cause analysis and code optimisation.',
      'Collaborated closely with developers, QA engineers and business analysts.',
    ],
    tech: [
      'React.js',
      'TypeScript',
      'JavaScript',
      'Liferay DXP',
      'React Client Extensions',
      'Redux Toolkit',
      'REST APIs',
      'Bootstrap',
      'HTML5',
      'CSS3',
      'Git / GitLab',
    ],
  },
  {
    id: 'annie',
    company: 'Annie Lifestyle Private Limited',
    role: 'React Developer Intern',
    type: 'Internship',
    start: '2024-07-01',
    end: '2024-11-04',
    summary: 'Front-end work on the e-commerce website of a clothing brand.',
    projects: [{ name: 'Annie Lifestyle', description: 'E-commerce clothing website' }],
    highlights: [
      'Built reusable React components for the storefront.',
      'Implemented interactive UI on product-related pages.',
      'Improved website usability and the overall shopping experience.',
      'Integrated REST APIs and worked alongside the development team.',
    ],
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'REST APIs'],
  },
]
