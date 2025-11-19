import React, { useState } from 'react';
import './AdvancedNavbar.css';

const AdvancedNavbar = ({ activeSection, onSectionChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSectionClick = (section) => {
    onSectionChange(section);
    setIsMenuOpen(false);
  };

  const menuItems = [
    { key: 'inicio', label: '🏠 Inicio', icon: '⛏️' },
    { key: 'figuras', label: '🦸 Criaturas', icon: '👹' },
    { key: 'construcciones', label: '🏰 Construcciones', icon: '🔨' },
    { key: 'biomas', label: '🌍 Biomas', icon: '🌲' },
    { key: 'tutoriales', label: '🎓 Tutoriales', icon: '📚' }
  ];

  return (
    <nav className="advanced-navbar minecraft-navbar">
      <div className="advanced-navbar__container">
        {/* Logo */}
        <div className="advanced-navbar__logo">
          <span className="navbar-icon">⛏️</span>
          <span className="advanced-navbar__logo-text">Minecraft Wiki</span>
        </div>

        {/* Menú para desktop */}
        <div className="advanced-navbar__menu">
          {menuItems.map(item => (
            <button
              key={item.key}
              className={`advanced-navbar__link minecraft-nav-link ${
                activeSection === item.key ? 'advanced-navbar__link--active minecraft-nav-link--active' : ''
              }`}
              onClick={() => handleSectionClick(item.key)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        
      </div>
    </nav>
  );
};

export default AdvancedNavbar;