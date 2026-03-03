import React from 'react'
import Profile from '../../assets/hero.jpeg';
import { Link } from 'react-router';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import Taiyyaba_khan_frontend from '../../pdf/Taiyyaba_khan(frontend).pdf';
import './home.css';

const Home = () => {
  return (
    <section className='hero-section'>
      <div className="hero-container">
        <div className="hero-left">
          <div className="profile-image-wrapper">
            <img src={Profile} alt="Taiyyaba Khan" className='profile-image' />
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I'm Taiyyaba Khan 
            </h1>
            
            <h2 className="hero-subtitle">
              Frontend Developer | React & Python
            </h2>
            
            <p className="hero-tagline">
              I build scalable web applications with modern frontend design and efficient backend systems.
            </p>
            
            <div className="hero-buttons">
              <Link to="/portfolio" className='btn btn-primary'>
                View Projects
              </Link>
              
              <a href={Taiyyaba_khan_frontend} download className='btn btn-secondary'>
                Download Resume
              </a>
            </div>
            
            <div className="social-links">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin />
              </a>
              <a href="mailto:taiyyabakhan817@gmail.com" className="social-link">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
