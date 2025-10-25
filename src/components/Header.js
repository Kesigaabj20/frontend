import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Code, BookOpen, Info, Mail, LogIn } from 'lucide-react';
import './Header.css';

const Header = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Code className="logo-icon" />
          <span className="logo-text">Code Analyzer - AI Code Analysis Tool</span>
        </div>
        
        <nav className="nav">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/analyzer') || isActive('/') ? 'active' : ''}`}
          >
            Analyzer
          </Link>
          <Link 
            to="/manual" 
            className={`nav-link ${isActive('/manual') ? 'active' : ''}`}
          >
            <BookOpen className="nav-icon" />
            Manual
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
          >
            <Info className="nav-icon" />
            About Us
          </Link>
          <Link 
            to="/contact" 
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
          >
            <Mail className="nav-icon" />
            Contact
          </Link>
          <Link 
            to="/login" 
            className={`nav-link login ${isActive('/login') ? 'active' : ''}`}
          >
            <LogIn className="nav-icon" />
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
