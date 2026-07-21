import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaChartBar, FaCode, FaImages, FaEnvelope } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/Profile.module.css';

interface NavigationProps {
  activeSection: string;
}

interface NavItem {
  id: string;
  icon: React.ReactElement;
  label: string;
}

const Navigation: React.FC<NavigationProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { id: 'home', icon: <FaHome />, label: 'Accueil' },
    { id: 'stats', icon: <FaChartBar />, label: 'Stats' },
    { id: 'skills', icon: <FaCode />, label: 'Compétences' },
    { id: 'portfolio', icon: <FaImages />, label: 'Portfolio' },
    { id: 'contact', icon: <FaEnvelope />, label: 'Contact' }
  ];

  const scrollToSection = (sectionId: string): void => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.nav 
      className="navbar navbar-expand-lg fixed-top py-3 px-3 px-md-4"
      style={{ 
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        backgroundColor: scrolled ? 'rgba(26, 26, 46, 0.85)' : 'rgba(26, 26, 46, 0.4)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(108, 92, 231, 0.25)' : '1px solid rgba(255, 255, 255, 0.05)',
        boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.35)' : 'none'
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container-fluid container-lg">
        {/* Logo avec marque claire et visible */}
        <motion.div 
          className="navbar-brand d-flex align-items-center cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollToSection('home')}
          style={{ cursor: 'pointer' }}
        >
          <span className="fw-bold fs-3" style={{ display: 'inline-flex', alignItems: 'baseline', gap: '0.35rem' }}>
            <span style={{ 
              background: 'linear-gradient(135deg, #FFA500, #FFD700)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: '#FFA500',
              fontWeight: 800
            }}>
              Toavina
            </span>
            <span style={{ 
              background: 'linear-gradient(135deg, #a8a4e6, #6c5ce7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: '#6c5ce7',
              fontWeight: 800
            }}>
              RAT.
            </span>
          </span>
        </motion.div>

        {/* Bouton menu mobile personnalisé */}
        <motion.button 
          className="navbar-toggler border-0 rounded-3 p-2" 
          type="button" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          whileTap={{ scale: 0.9 }}
          style={{ 
            backgroundColor: 'rgba(108, 92, 231, 0.15)',
            border: '1px solid rgba(108, 92, 231, 0.3)',
            outline: 'none'
          }}
        >
          <span className="navbar-toggler-icon" style={{ 
            backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba%28168, 164, 230, 0.9%29' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e\")"
          }}></span>
        </motion.button>

        {/* Menu de navigation */}
        <div className={`collapse navbar-collapse ${isMobileMenuOpen ? 'show rounded-4 p-3 mt-3 shadow-lg' : ''}`} style={{
          backgroundColor: isMobileMenuOpen ? 'rgba(22, 33, 62, 0.95)' : 'transparent',
          border: isMobileMenuOpen ? '1px solid rgba(108, 92, 231, 0.3)' : 'none',
          backdropFilter: isMobileMenuOpen ? 'blur(20px)' : 'none'
        }}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-1 gap-lg-2">
            {navItems.map(item => {
              const isActive = activeSection === item.id;
              return (
                <motion.li 
                  key={item.id}
                  className="nav-item position-relative"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-pill fw-medium"
                    style={{
                      background: isActive 
                        ? 'linear-gradient(135deg, rgba(108, 92, 231, 0.9), rgba(168, 164, 230, 0.8))' 
                        : 'transparent',
                      color: isActive ? '#ffffff' : 'rgba(236, 240, 241, 0.85)',
                      border: isActive ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid transparent',
                      boxShadow: isActive ? '0 4px 15px rgba(108, 92, 231, 0.4)' : 'none',
                      transition: 'all 0.3s ease',
                      fontSize: '0.95rem',
                      width: '100%'
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'rgba(108, 92, 231, 0.15)';
                        e.currentTarget.style.color = '#ffffff';
                        e.currentTarget.style.borderColor = 'rgba(108, 92, 231, 0.3)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'rgba(236, 240, 241, 0.85)';
                        e.currentTarget.style.borderColor = 'transparent';
                      }
                    }}
                  >
                    <span className="fs-5 d-flex align-items-center" style={{ color: isActive ? '#ffffff' : '#a8a4e6' }}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;