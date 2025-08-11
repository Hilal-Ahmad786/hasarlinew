import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { conversions } from '../lib/gtag';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handlePhoneClick = () => {
    conversions.PHONE_CALL();
  };

  const isActivePage = (path: string) => {
    if (path === '/' && router.pathname === '/') return true;
    return router.pathname.startsWith(path) && path !== '/';
  };

  return (
    <>
      {/* Notification bar */}
      <div className="notification-bar">
        7/24 Hizmet – Ücretsiz Ekspertiz!
      </div>
      
      <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          
          {/* Logo */}
          <div className="logo">
            <Link href="/">
              <h1 className="site-title">HasarlıAraçAlan</h1>
            </Link>
          </div>

          {/* Hamburger toggle */}
          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            id="hamburger" 
            aria-label="Menüyü aç"
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Navigation */}
          <nav className={`site-nav ${isMenuOpen ? 'active' : ''}`} id="navbar">
            <ul className="nav-list">
              <li>
                <Link href="/" className={isActivePage('/') ? 'active' : ''}>
                  Anasayfa
                </Link>
              </li>
              <li>
                <Link href="/istanbul/" className={isActivePage('/istanbul') ? 'active' : ''}>
                  İstanbul
                </Link>
              </li>
              <li>
                <Link href="/izmir/" className={isActivePage('/izmir') ? 'active' : ''}>
                  İzmir
                </Link>
              </li>
              <li>
                <Link href="/antalya/" className={isActivePage('/antalya') ? 'active' : ''}>
                  Antalya
                </Link>
              </li>
              <li>
                <a href="#iletisim">İletişim</a>
              </li>
            </ul>

            {/* Mobile-only CTA inside menu */}
            <a 
              href="tel:+905369298606" 
              className="mobile-cta-button cta-button"
              onClick={handlePhoneClick}
            >
              📞 Hemen Ara
            </a>
          </nav>

          {/* Desktop-only CTA */}
          <a 
            href="tel:+905369298606" 
            className="cta-button desktop-cta"
            onClick={handlePhoneClick}
          >
            📞 Hemen Ara
          </a>
        </div>

        <style jsx>{`
          .notification-bar {
            background: linear-gradient(135deg, #FF6B35, #F7931E);
            color: white;
            text-align: center;
            padding: 8px 0;
            font-weight: 600;
            font-size: 14px;
            position: relative;
            z-index: 1001;
          }

          .site-header {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            position: sticky;
            top: 0;
            z-index: 1000;
            transition: all 0.3s ease;
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
          }

          .site-header.scrolled {
            background: rgba(255, 255, 255, 0.98);
            box-shadow: 0 2px 30px rgba(0, 0, 0, 0.15);
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 70px;
          }

          .logo .site-title {
            font-size: 24px;
            font-weight: 700;
            background: linear-gradient(135deg, #FF6B35, #F7931E);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin: 0;
            text-decoration: none;
          }

          .hamburger {
            display: none;
            flex-direction: column;
            background: none;
            border: none;
            cursor: pointer;
            padding: 5px;
            z-index: 1002;
          }

          .hamburger span {
            width: 25px;
            height: 3px;
            background: #333;
            margin: 3px 0;
            transition: 0.3s;
            border-radius: 2px;
          }

          .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
          }

          .hamburger.active span:nth-child(2) {
            opacity: 0;
          }

          .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
          }

          .site-nav {
            display: flex;
            align-items: center;
          }

          .nav-list {
            display: flex;
            list-style: none;
            margin: 0;
            padding: 0;
            gap: 30px;
          }

          .nav-list a {
            text-decoration: none;
            color: #333;
            font-weight: 500;
            font-size: 16px;
            transition: all 0.3s ease;
            position: relative;
            padding: 5px 0;
          }

          .nav-list a:hover,
          .nav-list a.active {
            color: #FF6B35;
          }

          .nav-list a.active::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            right: 0;
            height: 2px;
            background: linear-gradient(90deg, #FF6B35, #F7931E);
            border-radius: 1px;
          }

          .cta-button {
            background: linear-gradient(135deg, #FF6B35, #F7931E);
            color: white;
            text-decoration: none;
            padding: 12px 24px;
            border-radius: 25px;
            font-weight: 600;
            font-size: 16px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
          }

          .cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 25px rgba(255, 107, 53, 0.4);
          }

          .mobile-cta-button {
            display: none;
            margin-top: 20px;
          }

          @media (max-width: 768px) {
            .hamburger {
              display: flex;
            }

            .site-nav {
              position: fixed;
              top: 0;
              right: -100%;
              width: 280px;
              height: 100vh;
              background: white;
              flex-direction: column;
              justify-content: flex-start;
              padding: 100px 30px 30px;
              transition: right 0.3s ease;
              box-shadow: -5px 0 20px rgba(0, 0, 0, 0.1);
            }

            .site-nav.active {
              right: 0;
            }

            .nav-list {
              flex-direction: column;
              gap: 20px;
              width: 100%;
            }

            .nav-list a {
              font-size: 18px;
              padding: 10px 0;
              border-bottom: 1px solid #eee;
            }

            .desktop-cta {
              display: none;
            }

            .mobile-cta-button {
              display: block;
            }
          }
        `}</style>
      </header>
    </>
  );
};

export default Header;