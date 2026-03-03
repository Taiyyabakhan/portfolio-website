import React from 'react'
import { skill } from '../../Data';
import SkillsItem from '../../components/SkillsItem';
import { resume } from '../../Data';
import ResumeItem from '../../components/ResumeItem';
import './about.css';

const About = () => {
  return (
    <main className='section container'>
      <section className='about'>
        <h2 className='section-title'>
          Developer <span>Profile</span>
        </h2>

        <div className="about-container grid">
          <div className='about-description'>
            <p className="about-text">
              I'm a Final-year Information Technology student and aspiring Full-Stack Developer with hands-on experience in building responsive web applications using React.js, JavaScript, and Tailwind CSS, along with backend development using Node.js, Express.js, MongoDB, and Python.
            </p>
            
            <p className="about-text">
              I enjoy developing scalable, user-friendly applications by combining clean frontend design with efficient backend logic. Through internships and academic projects, I have gained practical experience in API integration, database handling, and performance optimization.
            </p>
            
            <p className="about-text">
              I'm passionate about continuously learning modern technologies and building impactful full-stack solutions.
            </p>

            <h4 className="about-subtitle">What I Bring</h4>
            <ul className="about-list">
              <li className="about-list-item">Strong understanding of frontend architecture and responsive design</li>
              <li className="about-list-item">Experience building RESTful APIs and integrating backend services</li>
              <li className="about-list-item">Knowledge of database design and optimization (MongoDB)</li>
              <li className="about-list-item">Clean, maintainable, and scalable code practices</li>
              <li className="about-list-item">Git-based version control and collaborative workflow</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="separator"></div>

      <section className="skills">
        <h3 className="section-subtitle subtitle-center">My Skills</h3>
        <div className="skills-container grid">
          <div className="skills-group">
            <h3 className="skills-title">Frontend Developer</h3>

            <div className="skills-items grid">
              {skill.map((val) => {
                if(val.category === 'developer') {
                  return <SkillsItem key={val.id} {...val}/>;
                }
              })}
            </div>
          </div>

        <div className="skills-group">
            <h3 className="skills-title">Backend Developer</h3>

            <div className="skills-items grid">
              {skill.map((val) => {
                if(val.category === 'backend') {
                  return <SkillsItem key={val.id} {...val}/>;
                }
              })}
            </div>
        </div>
        </div>
      </section>

      <div className="separator"></div>

      <section className="resume">
        <h3 className="section-subtitle subtitle-center">Experience & Education</h3>
        <div className="resume-container grid">
          <div className="resume-group grid">
            <h4 className="resume-group-title">Experience</h4>
            {resume.map((val) => {
              if(val.category === 'experience') {
                 return <ResumeItem  key={val.id}  {...val} />;
              }
            })}
          </div>

          <div className="resume-group grid">
            <h4 className="resume-group-title">Education</h4>
            {resume.map((val) => {
              if(val.category === 'education') {
                return <ResumeItem  key={val.id}  {...val} />;
              }
            })}
          </div>
        </div>
      </section>
    </main>
  )
}

export default About
