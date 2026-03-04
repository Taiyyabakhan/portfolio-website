import React, { useState, useEffect } from 'react'
import { links } from '../../Data';
import { NavLink } from 'react-router';
import { RiMoonLine, RiSunLine, RiMenu3Line, RiCloseLine } from "react-icons/ri";
import './navbar.css';

const Navbar = () => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkTheme(true);
      document.body.classList.add('dark-theme');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkTheme;
    setIsDarkTheme(newTheme);
    
    if (newTheme) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className='nav'>
      {/* Logo/Brand */}
      <div className='nav-brand'>
        <a href='/' className='nav-logo'>
          Taiyyaba
        </a>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className='mobile-menu-toggle'
        onClick={toggleMobileMenu}
        title="Toggle menu"
      >
        {isMobileMenuOpen ? <RiCloseLine /> : <RiMenu3Line />}
      </button>

      <div className="nan-menu">
        <ul className={`nav-list grid ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}>
          {links.map(({name, icon, path}, index) => {
            return(
              <li className='nav-item' key={index}>
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    isActive
                      ? "nav-link active-nav" 
                      : "nav-link"
                  }
                >
                  {icon}
                  <span className="nav-name">{name}</span>
                </NavLink>
              </li>
            )
          })}
        </ul>

        {/* Theme Toggle - After navigation links */}
        <button 
          className='nav-theme-toggle' 
          onClick={toggleTheme}
          title={isDarkTheme ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDarkTheme ? <RiSunLine /> : <RiMoonLine />}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
