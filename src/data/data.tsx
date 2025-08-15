import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  BuildingOffice2Icon,
  CalendarIcon,
  FlagIcon,
  MapIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

import GithubIcon from '../components/Icon/GithubIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
// import StackOverflowIcon from '../components/Icon/StackOverflowIcon';
import TwitterIcon from '../components/Icon/TwitterIcon';
import heroImage from '../images/header-background.webp';
import porfolioImage1 from '../images/portfolio/portfolio-1.jpg';
import porfolioImage2 from '../images/portfolio/portfolio-2.jpg';
import porfolioImage3 from '../images/portfolio/portfolio-3.jpg';
import porfolioImage4 from '../images/portfolio/portfolio-4.jpg';
import porfolioImage5 from '../images/portfolio/portfolio-5.jpg';
import porfolioImage6 from '../images/portfolio/portfolio-6.jpg';
import porfolioImage7 from '../images/portfolio/portfolio-7.jpg';
import porfolioImage8 from '../images/portfolio/portfolio-8.jpg';
import porfolioImage9 from '../images/portfolio/portfolio-9.jpg';
import porfolioImage10 from '../images/portfolio/portfolio-10.jpg';
import porfolioImage11 from '../images/portfolio/portfolio-11.jpg';
import profilepic from '../images/profilepic.jpg';
import testimonialImage from '../images/testimonial.webp';
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TestimonialSection,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Resume',
  description: "Resume of Ajay",
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'resume',
  Skills: 'skills',
  Stats: 'stats',
  Testimonials: 'testimonials',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: `I'm Ajay.`,
  description: (
    <>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        A Pondicherry-based <strong>Associate Software Developer</strong> with experience in building modern web applications.
        I previously worked at Capgemini, contributing to the development of enterprise-grade software solutions.
      </p>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        Currently, I’m exploring new opportunities and sharpening my skills in full stack development,
        with a strong focus on <strong className="text-stone-100">React, backend integrations,</strong> and real-world problem-solving. In my free time,
        you’ll find me reading books, learning new technologies, and staying active through sports.
      </p>
    </>
  ),
  actions: [
    {
      href: '/assets/AVG.pdf',
      text: 'Resume',
      primary: true,
      Icon: ArrowDownTrayIcon,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Contact',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: `I'm a passionate frontend developer who enjoys building clean, responsive, and user-friendly interfaces using React and modern web technologies. I thrive in collaborative environments, love solving real-world UI/UX challenges, and constantly aim to improve my skills. Whether it’s crafting smooth interactions or optimizing performance, I focus on delivering meaningful digital experiences.`,
  aboutItems: [
    {label: 'Location', text: 'Pondicherry', Icon: MapIcon},
    {label: 'Age', text: '25', Icon: CalendarIcon},
    {label: 'Nationality', text: 'Indian', Icon: FlagIcon},
    {label: 'Interests', text: 'Books, Sports', Icon: SparklesIcon},
    {label: 'Study', text: 'Pondicherry University', Icon: AcademicCapIcon},
    {label: 'Employment', text: 'Capgemini', Icon: BuildingOffice2Icon},
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'Spoken languages',
    skills: [
      {
        name: 'English',
        level: 9,
      },
      {
        name: 'Tamil',
        level: 9,
      },
     
    ],
  },
  {
    name: 'Frontend development',
    skills: [
      {
        name: 'React',
        level: 9,
      },
      {
        name: 'Typescript',
        level: 7,
      },
      {
        name: 'Bootstrap',
        level: 7,
      },
    ],
  },
  {
    name: 'Backend development',
    skills: [
      {
        name: 'Node.js',
        level: 8,
      },
      {
        name: 'Python',
        level: 8,
      },
      {
        name: 'Django/Flask',
        level: 7,
      },
    ],
  },
  {
    name: 'Database Management',
    skills: [
      {
        name: 'MySQL',
        level: 8,
      },
      
    ],
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Project title 1',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage1,
  },
  {
    title: 'Project title 2',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage2,
  },
  {
    title: 'Project title 3',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage3,
  },
  {
    title: 'Project title 4',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage4,
  },
  {
    title: 'Project title 5',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage5,
  },
  {
    title: 'Project title 6',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage6,
  },
  {
    title: 'Project title 7',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage7,
  },
  {
    title: 'Project title 8',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage8,
  },
  {
    title: 'Project title 9',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage9,
  },
  {
    title: 'Project title 10',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage10,
  },
  {
    title: 'Project title 11',
    description: 'Give a short description of your project here.',
    url: 'https://reactresume.com',
    image: porfolioImage11,
  },
];

/**
 * Resume section -- TODO: Standardize resume contact format or offer MDX
 */
export const education: TimelineItem[] = [
  {
    date: 'Aug 2017 - Sep 2021',
    location: 'Rajiv Gandhi College of Engineering',
    title: 'Bachelor of Electronics and Communication Engineering',
    content: <p>Completed B.E. in Electronics and Communication Engineering from Rajiv Gandhi College of Engineering (2017–2021), building a strong foundation in circuits, embedded systems, and programming.</p>,
  },
 
];

export const experience: TimelineItem[] = [
  {
    date: 'Jan 2022 - Sep 2024',
    location: 'Capgemini (Chennai)',
    title: 'Associate',
    content: (
      <p>
       Worked as an Associate Developer on enterprise-level applications using React.js for the frontend and Node.js with Express for backend services. Built reusable UI components, integrated RESTful APIs, and contributed to scalable backend modules using MySQL. Also have working knowledge of Python frameworks like Django and Flask, enhancing flexibility in backend development.

.
      </p>
    ),
  },
  
];

/**
 * Testimonial section
 */
export const testimonial: TestimonialSection = {
  imageSrc: testimonialImage,
  testimonials: [
    {
      name: 'Priya Sharma',
      text: 'Ajay is a dedicated developer who consistently delivers high-quality work. His attention to detail and willingness to learn new technologies make him a valuable team member.',
    },
    {
      name: 'Rahul Verma',
      text: 'Working with Ajay was a great experience. He is proactive, communicates clearly, and always strives to improve both himself and the project.',
    },
  ],
};

/**
 * Contact section
 */

export const contact: ContactSection = {
  headerText: 'Get in touch.',
  description: 'I am currently looking for new opportunities. If you have a project that you think I would be a good fit for, please reach out to me.',
  items: [
    {
      type: ContactType.Email,
      text: 'ajaygv26@gmail.com',
      href: 'mailto:ajaygv26@gmail.com',
    },
    {
      type: ContactType.Location,
      text: 'Pondicherry, India',
      href: 'https://www.google.ca/maps/place/Pondicherry,+India',
    },

    {
      type: ContactType.Github,
      text: 'ajaygv26',
      href: 'https://github.com/ajaygv',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {label: 'Github', Icon: GithubIcon, href: 'https://github.com/ajaygv'},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/ajayportfolio/'},
  {label: 'Twitter', Icon: TwitterIcon, href: 'https://twitter.com/ajaygv26'},
];
