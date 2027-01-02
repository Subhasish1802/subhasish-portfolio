import config from '~/config.json';

export const navLinks = [
  {
    label: 'Projects',
    pathname: '/#project-1',
  },
  {
    label: 'Experience',
    pathname: '/#experience',
  },
  {
    label: 'Details',
    pathname: '/#details',
  },
  {
    label: 'Certificate',
    pathname: 'https://drive.google.com/file/d/1fOiRObLzmApP9z7P3v1hWCMGtijFee8I/view?usp=sharing',
  },
  {
    label: 'Contact',
    pathname: '/contact',
  },
];

export const socialLinks = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/subhasish-padhi-791190314',
    icon: 'linkedin',
  },
  {
    label: 'Github',
    url: `https://github.com/${config.github}`,
    icon: 'github',
  },
  {
    label: 'Email',
    url: 'mailto:subhasish1802@gmail.com',
    icon: 'mail',
  },
];
