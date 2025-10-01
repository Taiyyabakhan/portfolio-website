import React from 'react'
import Profile from '../../assets/home.jpg';
import { Link } from 'react-router';
import { RiArrowRightLine } from "react-icons/ri";
import './home.css';


const Home = () => {
  return (
    <section className='home-container grid'>
      <img src={Profile} alt="" className='home-img' />


      <div className="-home-content">
        <h1 className='home-title'>
          <span>I'm Taiyyaba Khan <br/>Web Developer</span>
        </h1>

        <p className='home-description'>
            I'm a passionate B.Tech IT student and aspiring web developer with hands-on experience 
            in building interactive and responsive applications. I have worked on projects like 
            portfolio websites, e-commerce platforms, and clone websites using React, HTML, CSS, 
            and JavaScript. With a strong foundation in Python and an interest in backend 
            development.    
        </p>

        <Link to="/about" className='button'>More About Me 
        <span className="button-icon">
          <RiArrowRightLine />
        </span>
        </Link>
      </div>

      <div className="color-block"></div>

    </section>
    

  )
}

export default Home
