
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Sparkles } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import '../styles/navbar.css';

const navItems = [
  { id: 'home', label: 'nav.home' },
  { id: 'projects', label: 'nav.projects' },
  { id: 'about', label: 'nav.about' },
  { id: 'contact', label: 'nav.contact' },
];

export default function Navbar() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        <a
          href="#home"
          className="navbar-brand"
          onClick={() => setMenuOpen(false)}
        >
          <Sparkles size={22} />
          <span>CMV.</span>
        </a>

        <nav
          id="main-navigation"
          aria-label={t('nav.home') === 'Home'
            ? 'Main navigation'
            : 'Navegação principal'}
          className={`navbar-links ${menuOpen ? 'open' : ''}`}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <LanguageToggle />
          <ThemeToggle />

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>
    </header>
  );
}