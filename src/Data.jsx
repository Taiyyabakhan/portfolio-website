import { FaHome, FaUser, FaFolderOpen, FaEnvelopeOpen } from 'react-icons/fa';

import { RiBriefcase4Fill, RiGraduationCapFill } from 'react-icons/ri';

import skillsImg1 from './assets/html-logo.svg';
import skillsImg2 from './assets/css-logo.svg';
import skillsImg3 from './assets/javascript-logo.svg';
import skillsImg4 from './assets/react-logo.svg';
import skillsImg5 from './assets/tailwind-css-logo.svg';

import skillsImg6 from './assets/node.png';
import skillsImg7 from './assets/Python_logo.png';
import skillsImg8 from './assets/express.png';
import skillsImg9 from './assets/mongo.png';
import skillsImg10 from './assets/MySQL.png';

import projectImg1 from './assets/project-1.webp';
import projectImg2 from './assets/project-2.jpeg';
import projectImg3 from './assets/project-3.jpeg';
import projectImg4 from './assets/project-4.jpeg';
import projectImg5 from './assets/project-5.jpg';

import Theme1 from './assets/red.png';
import Theme2 from './assets/blueviolet.png';
import Theme3 from './assets/blue.png';
import Theme4 from './assets/magenta.png';
import Theme5 from './assets/yellowgreen.png';
import Theme6 from './assets/orange.png';
import Theme7 from './assets/yellow.png';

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
    name: 'Portfolio',
    icon: <FaFolderOpen className='nav-icon' />,
    path: '/portfolio',
  },

  {
    name: 'Contact',
    icon: <FaEnvelopeOpen className='nav-icon' />,
    path: '/contact',
  },
];

export const personalInfo = [
  {
    title: 'First Name : ',
    description: 'Taiyaba',
  },

  {
    title: 'Last Name : ',
    description: 'Khan',
  },

  {
    title: 'Age : ',
    description: '21 Years',
  },

  {
    title: 'Nationality : ',
    description: 'Indian',
  },

  {
    title: 'Student Projects : ',
    description: ' Portfolio website',
  },

  {
    title: 'Internship : ',
    description: 'CodSoft (Python Development)',
  },

  {
    title: 'Address : ',
    description: 'Mumbai, Maharashtra',
  },

  {
    title: 'Phone : ',
    description: '+91-7558319276',
  },

  {
    title: 'Email : ',
    description: 'taiyyabakhan817@mail.com',
  },

  {
    title: 'Languages : ',
    description: 'Hindi, English',
  },
];

export const stats = [
  {
    no: '3+',
    title: 'Academic <br /> Projects',
  },

  {
    no: '5+',
    title: 'Technical <br /> Skills',
  },

  {
    no: '1+',
    title: 'Internships <br /> Completed',
  },

  {
    no: '8+',
    title: 'Certificates <br /> Earned',
  },
];

export const skill = [
  {
    id: 1,
    img: skillsImg1,
    title: 'HTML',
    level: 'Intermediate',
    category: 'developer',
  },

  {
    id: 2,
    img: skillsImg2,
    title: 'CSS',
    level: 'Advanced',
    category: 'developer',
  },

  {
    id: 3,
    img: skillsImg3,
    title: 'JavaScript',
    level: 'Intermediate',
    category: 'developer',
  },

  {
    id: 4,
    img: skillsImg4,
    title: 'React',
    level: 'Basic',
    category: 'developer',
  },

  {
    id: 5,
    img: skillsImg5,
    title: 'Tailwind',
    level: 'Intermediate',
    category: 'developer',
  },

  {
    id: 6,
    img: skillsImg6,
    title: 'Node.js',
    level: 'Basic',
    category: 'backend',
  },

  {
    id: 7,
    img: skillsImg7,
    title: 'Python',
    level: 'Basic',
    category: 'backend',
  },

  {
    id: 8,
    img: skillsImg8,
    title: 'Express.js',
    level: 'Intermediate',
    category: 'backend',
  },

  {
    id: 9,
    img: skillsImg9,
    title: 'MongoDB',
    level: 'Intermediate',
    category: 'backend',
  },

  {
    id: 10,
    img: skillsImg10,
    title: 'MySQL',
    level: 'Basic',
    category: 'backend',
  },
];


export const resume = [
  {
    id: 1,
    category: 'experience',
    icon: <RiBriefcase4Fill />,
    year: '2025',
    title: 'E-Commerce Website <span> Personal Project </span>',
    desc: 'Developed a full-featured e-commerce platform with product listings, shopping cart, and payment integration using React and Tailwind CSS.',
  },

  {
    id: 2,
    category: 'experience',
    icon: <RiBriefcase4Fill />,
    year: '2025',
    title: 'Portfolio Website <span> Personal Project </span>',
    desc: 'Designed and developed a responsive portfolio website using React and CSS to showcase my skills and projects.',
  },

  {
    id: 3,
    category: 'experience',
    icon: <RiBriefcase4Fill />,
    year: '2024 ',
    title: 'Python Programming Intern <span> CodSoft </span>',
    desc: 'Developed multiple applications including calculator, password generator, contact book, and more using Python and Tkinter.',
  },

  {
    id: 4,
    category: 'education',
    icon: <RiGraduationCapFill />,
    year: '2022-2026',
    title: 'Engineering Degree <span> Mumbai University </span>',
    desc: 'Pursuing a Bachelor of Engineering in Information Technology, focusing on software development, databases, IoT, and AI. Actively working on academic and personal projects to enhance practical skills.',

  },

  {
    id: 5,
    category: 'education',
    icon: <RiGraduationCapFill />,
    year: '2019-2021',
    title: 'Higher Secondary Education <span> Science Stream </span>',
    desc: 'Completed 12th grade in Science (Physics, Chemistry, Mathematics, Biology) with focus on developing analytical and problem-solving skills.',
  },

  {
  id: 6,
  category: 'education',
  icon: <RiGraduationCapFill />,
  year: '2019 - 2020',
  title: 'Secondary School Certificate (SSC) <span> Maharashtra State Board </span>',
  desc: 'Completed 10th grade with distinction, building a strong foundation in mathematics and science.',
},

];

export const portfolio = [
  {
    id: 1,
    img: projectImg1,
    title: 'To-Do List Application',
    description:
    'A task management app built using Python and Tkinter, allowing users to add, delete, and manage tasks efficiently.',
    skills: [skillsImg7],
    link: '',
  },

  {
    id: 2,
    img: projectImg2,
    title: 'Portfolio Website',
    description:
      'My personal portfolio website built using React and CSS to showcase my projects and skills.',
    skills: [skillsImg4, skillsImg2],
    link: '',
  },

  {
    id: 3,
    img: projectImg3,
    title: 'Netflix Webpage',
    description:
      'Short description of the project that was carried out in this portfolio.',
    skills: [skillsImg1, skillsImg2],
    link: '',
  },

  {
    id: 4,
    img: projectImg4,
    title: 'E-Commerce Website',
    description:
      'A full-stack e-commerce website built with React, Node.js, and MongoDB. Features include product listings, cart, checkout, and secure payment integration.',
    skills: [skillsImg4, skillsImg5],
    link: '',
  },

  {
    id: 5,
    img: projectImg5,
    title: 'Construction Landing Page',
    description:
      'Short description of the project that was carried out in this portfolio.',
    skills: [skillsImg1, skillsImg2, skillsImg3],
    link: '',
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

