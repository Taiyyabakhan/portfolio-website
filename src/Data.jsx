import { FaHome, FaUser, FaFolderOpen, FaEnvelopeOpen } from 'react-icons/fa';

import { RiBriefcase4Fill, RiGraduationCapFill } from 'react-icons/ri';

import skillsImg1 from './assets/html-logo.svg';
import skillsImg2 from './assets/css-logo.svg';
import skillsImg3 from './assets/javascript-logo.svg';
import skillsImg4 from './assets/react-logo.svg';
import skillsImg5 from './assets/tailwind-css-logo.svg';
import typescriptImg from './assets/typescript.png';
import flutter from './assets/flutter.png';

import skillsImg6 from './assets/node.png';
import skillsImg7 from './assets/Python_logo.png';
import skillsImg8 from './assets/express.png';
import skillsImg9 from './assets/mongo.png';
import skillsImg10 from './assets/MySQL.png';

import projectImg1 from './assets/project-1.jpg';
import projectImg2 from './assets/project-2.png';
import projectImg3 from './assets/project-3.jpeg';
import projectImg4 from './assets/project-4.jpeg';
import projectImg5 from './assets/project-5.png';

export const links = [
  {
    name: 'Home',
    icon: <FaHome className='nav-icon' />,
    path: '/',
  },

  {
    name: 'About',
    icon: <FaUser className='nav-icon' />,
    path: '/about',
  },

  {
    name: 'Projects',
    icon: <FaFolderOpen className='nav-icon' />,
    path: '/portfolio',
  },

  {
    name: 'Contact',
    icon: <FaEnvelopeOpen className='nav-icon' />,
    path: '/contact',
  },
];

export const skill = [
  {
    id: 1,
    img: skillsImg1,
    title: 'HTML',
    category: 'developer',
  },

  {
    id: 2,
    img: skillsImg2,
    title: 'CSS',
    category: 'developer',
  },

  {
    id: 3,
    img: skillsImg3,
    title: 'JavaScript',
    category: 'developer',
  },

  {
    id: 4,
    img: skillsImg4,
    title: 'React',
    category: 'developer',
  },

  {
    id: 5,
    img: skillsImg5,
    title: 'Tailwind CSS',
    category: 'developer',
  },

  {
    id: 6,
    img: typescriptImg,
    title: 'TypeScript',
    category: 'developer',
  },

  {
    id: 7,
    img: skillsImg6,
    title: 'Node.js',
    category: 'backend',
  },

  {
    id: 8,
    img: skillsImg7,
    title: 'Python',
    category: 'backend',
  },

  {
    id: 9,
    img: skillsImg8,
    title: 'Express.js',
    category: 'backend',
  },

  {
    id: 10,
    img: skillsImg9,
    title: 'MongoDB',
    category: 'backend',
  },

  {
    id: 11,
    img: skillsImg10,
    title: 'MySQL',
    category: 'backend',
  },
];

export const resume = [
  {
    id: 1,
    category: 'experience',
    icon: <RiBriefcase4Fill />,
    year: 'Nov 2025 - Present',
    title: 'Frontend Developer Intern <span> Dehix - Remote </span>',
    desc: 'Worked on building responsive and scalable frontend interfaces using modern technologies. Contributed to backend API integration and collaborated with cross-functional teams in a Web3 startup environment.',
  },

  {
    id: 2,
    category: 'experience',
    icon: <RiBriefcase4Fill />,
    year: '2024',
    title: 'Python Developer Intern <span> Codsoft - Remote</span>',
    desc: 'Developed multiple applications including calculator, password generator, contact book, and more using Python and Tkinter.',
  },

  

/*  {
    id: 3,
    category: 'experience',
    icon: <RiBriefcase4Fill />,
    year: '2025',
    title: 'Portfolio Website <span> Personal Project </span>',
    desc: 'Designed and developed a responsive portfolio website using React and CSS to showcase my skills and projects.',
  }, 

  {
    id: 4,
    category: 'experience',
    icon: <RiBriefcase4Fill />,
    year: '2024 ',
    title: 'Python Programming Intern <span> CodSoft </span>',
    desc: 'Developed multiple applications including calculator, password generator, contact book, and more using Python and Tkinter.',
  },
*/
  {
    id: 5,
    category: 'education',
    icon: <RiGraduationCapFill />,
    year: '2022-2026',
    title: 'Engineering Degree <span> Mumbai University </span>',
    desc: 'Pursuing a Bachelor of Engineering in Information Technology, focusing on software development, databases, IoT, and AI. Actively working on academic and personal projects to enhance practical skills.',
  },

  {
    id: 6,
    category: 'education',
    icon: <RiGraduationCapFill />,
    year: '2019-2021',
    title: 'Higher Secondary Education <span> Science Stream </span>',
    desc: 'Completed 12th grade in Science (Physics, Chemistry, Mathematics, Biology) with focus on developing analytical and problem-solving skills.',
  },

  {
    id: 7,
    category: 'education',
    icon: <RiGraduationCapFill />,
    year: '2019 - 2020',
    title: 'Secondary School Certificate (SSC) <span> Maharashtra State Board </span>',
    desc: 'Completed 10th grade with distinction, building a strong foundation in mathematics and science.',
  },
];

export const portfolio = [
  {
    id: 4,
    img: projectImg4,
    title: 'E-Commerce Website',
    description:
      'A full-stack e-commerce website built with React, Node.js, and MongoDB. Features include product listings, cart, checkout, and secure payment integration.',
    skills: [skillsImg4, skillsImg5],
    link: 'https://frontend-seven-bice-86.vercel.app/',
  },

  {
    id: 5,
    img: projectImg5,
    title: 'MediConnect',
    description:
      'A healthcare platform that connects patients with doctors and provides medical consultations.',
    skills: [skillsImg1, skillsImg2, skillsImg3],
    link: 'https://github.com/svidhi08/MediConnect',
  },

  {
    id: 2,
    img: projectImg2,
    title: 'Flutter Application',
    description:
      'A mobile app UI inspired by Instagram, built using Flutter with a focus on responsive design and reusable widgets.',
    skills: [flutter],
    link: 'https://github.com/Taiyyabakhan/flutter_application_1',
  },

  {
    id: 1,
    img: projectImg1,
    title: 'PCOS-Detection',
    description:
    'A machine learning project to detect Polycystic Ovary Syndrome (PCOS) using various algorithms and datasets.',
    skills: [skillsImg7],
    link: 'https://github.com/Taiyyabakhan/DATA_SCIENCE',
  },

  {
    id: 3,
    img: projectImg3,
    title: 'Netflix Webpage',
    description:
      'Short description of the project that was carried out in this portfolio.',
    skills: [skillsImg1, skillsImg2],
    link: 'https://github.com/Taiyyabakhan/Web-Development',
  },


];

export const themes = [
  {
    hue: 200, // cyan blue
    color: "hsl(200, 100%, 55%)",
  },
  {
    hue: 280, // violet
    color: "hsl(280, 95%, 65%)",
  },
  {
    hue: 150, // emerald green
    color: "hsl(150, 60%, 45%)",
  },
  {
    hue: 15, // bright orange
    color: "hsl(15, 100%, 60%)",
  },
  {
    hue: 50, // gold/yellow
    color: "hsl(50, 100%, 55%)",
  },
  {
    hue: 320, // pink/purple
    color: "hsl(320, 70%, 55%)",
  },
  {
    hue: 45, // golden yellow
    color: "hsl(45, 85%, 50%)",
  },
];

