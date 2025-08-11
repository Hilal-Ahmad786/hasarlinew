import React from 'react';
import Link from 'next/link';
import { conversions } from '../lib/gtag';

const Footer: React.FC = () => {
  const handlePhoneClick = () => {
    conversions.PHONE_CALL();
  };

  const handleWhatsAppClick = () => {
    conversions.WHATSAPP_CLICK();
  };

  const currentYear = new Date().getFullYear();

  const cityLinks = [
    { name: 'İstanbul', path: '/istanbul' },
    { name: 'Bursa', path: '/bursa' },
    { name: 'Kocaeli', path: '/kocaeli' },
    { name: 'Sakarya', path: '/sakarya' },
    { name: 'Balıkesir', path: '/balikesir' },
    { name: 'Tekirdağ', path: '/tekirdag' }
  ];

  const serviceLinks = [
    { name: 'Hasarlı Araç Alan', path: '/hizmetler/hasarli-arac-alan' },
    { name: 'Kazalı Araç Alan', path: '/hizmetler/kazali-arac-alan' },
    { name: 'Pert Araç Alan', path: '/hizmetler/pert-arac-alan' },
    { name: 'Motor Aralı Araç', path: '/hizmetler/motor-arali-arac-alan' },
    { name: 'Yanmış Araç Alan', path: '/hizmetler/yanmis-arac-alan' }
  ];

  return (
    <footer className="footer">
      <div className="footer__pattern"></div>
      
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            
            {/* Company Info */}
            <div className="footer__section">
              <div className="footer__logo">
                <h3 className="footer__logo-text">
                  <span>Marmara</span>
                  <span className="footer__logo-accent">PERT</span>
                </h3>
                <p className="footer__tagline">Hasarlı Araç Alan Güvenilir Merkez</p>
              </div>
              
              <p className="footer__description">
                Marmara bölgesinde hasarlı, kazalı, pert araç alımında 15 yıllık deneyim. 
                Ücretsiz ekspertiz, anında nakit ödeme ve noter işlemleriyle yanınızdayız.
              </p>
              
              <div className="footer__certifications">
                <div className="certification-badge">
                  <i className="fas fa-certificate"></i>
                  <span>TSEK Onaylı</span>
                </div>
                <div className="certification-badge">
                  <i className="fas fa-shield-alt"></i>
                  <span>KVKK Uyumlu</span>
                </div>
                <div className="certification-badge">
                  <i className="fas fa-handshake"></i>
                  <span>Güvenli İşlem</span>
                </div>
              </div>
            </div>

            {/* Cities */}
            <div className="footer__section">
              <h4 className="footer__title">
                <i className="fas fa-map-marked-alt"></i>
                Hizmet Verdiğimiz Şehirler
              </h4>
              <ul className="footer__links">
                {cityLinks.map((city) => (
                  <li key={city.path}>
                    <Link href={city.path} className="footer__link">
                      <i className="fas fa-chevron-right"></i>
                      {city.name} Hasarlı Araç Alan
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer__section">
              <h4 className="footer__title">
                <i className="fas fa-tools"></i>
                Hizmetlerimiz
              </h4>
              <ul className="footer__links">
                {serviceLinks.map((service) => (
                  <li key={service.path}>
                    <Link href={service.path} className="footer__link">
                      <i className="fas fa-chevron-right"></i>
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
              
              <div className="footer__features">
                <div className="feature-item">
                  <i className="fas fa-clock"></i>
                  <span>7/24 Hizmet</span>
                </div>
                <div className="feature-item">
                  <i className="fas fa-truck"></i>
                  <span>Ücretsiz Çekici</span>
                </div>
                <div className="feature-item">
                  <i className="fas fa-money-bill-wave"></i>
                  <span>Anında Ödeme</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="footer__section">
              <h4 className="footer__title">
                <i className="fas fa-headset"></i>
                İletişim & Destek
              </h4>
              
              <div className="footer__contact">
                <a 
                  href="tel:+905369298606" 
                  className="contact-item contact-item--primary"
                  onClick={handlePhoneClick}
                >
                  <div className="contact-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="contact-info">
                    <span className="contact-label">7/24 Destek Hattı</span>
                    <span className="contact-value">0 (536) 929 86 06</span>
                  </div>
                </a>

                <a 
                  href="https://wa.me/905369298606"
                  className="contact-item contact-item--whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                >
                  <div className="contact-icon">
                    <i className="fab fa-whatsapp"></i>
                  </div>
                  <div className="contact-info">
                    <span className="contact-label">WhatsApp</span>
                    <span className="contact-value">Anında Teklif Al</span>
                  </div>
                </a>

                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="contact-info">
                    <span className="contact-label">E-posta</span>
                    <span className="contact-value">info@marmarapert.com</span>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="contact-info">
                    <span className="contact-label">Hizmet Alanı</span>
                    <span className="contact-value">Marmara Bölgesi</span>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="footer__social">
                <h5 className="social-title">Bizi Takip Edin</h5>
                <div className="social-links">
                  <a href="#" className="social-link" aria-label="Facebook">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" className="social-link" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" className="social-link" aria-label="YouTube">
                    <i className="fab fa-youtube"></i>
                  </a>
                  <a href="#" className="social-link" aria-label="LinkedIn">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a 
                    href="https://wa.me/905369298606" 
                    className="social-link social-link--whatsapp" 
                    aria-label="WhatsApp"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                  >
                    <i className="fab fa-whatsapp"></i>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="footer__cta">
        <div className="container">
          <div className="cta-content">
            <div className="cta-text">
              <h3>Hasarlı Aracınızı Hemen Değerlendirin!</h3>
              <p>30 dakikada nakit teklif, ücretsiz ekspertiz ve çekici hizmeti</p>
            </div>
            <div className="cta-buttons">
              <a 
                href="tel:+905369298606" 
                className="btn btn-primary"
                onClick={handlePhoneClick}
              >
                <i className="fas fa-phone"></i>
                Hemen Ara
              </a>
              <a 
                href="https://wa.me/905369298606"
                className="btn btn-success"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
              >
                <i className="fab fa-whatsapp"></i>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-content">
            <div className="footer__copyright">
              <p>
                © {currentYear} <strong>Marmara PERT</strong> - Hasarlı Araç Alan. 
                Tüm hakları saklıdır.
              </p>
            </div>
            
            <div className="footer__legal">
              <Link href="/kvkk" className="legal-link">
                KVKK Aydınlatma Metni
              </Link>
              <span className="separator">|</span>
              <Link href="/cookie" className="legal-link">
                Çerez Politikası
              </Link>
              <span className="separator">|</span>
              <Link href="/sitemap.xml" className="legal-link">
                Site Haritası
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--gradient-dark);
          color: white;
          position: relative;
          overflow: hidden;
          margin-top: var(--space-20);
        }

        .footer__pattern {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") repeat;
          opacity: 0.5;
        }

        .footer__main {
          position: relative;
          z-index: 2;
          padding: var(--space-20) 0;
        }

        .footer__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-12);
        }

        .footer__section {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .footer__logo {
          margin-bottom: var(--space-4);
        }

        .footer__logo-text {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-3xl);
          font-weight: 800;
          margin-bottom: var(--space-2);
        }

        .footer__logo-text span:first-child {
          color: white;
        }

        .footer__logo-accent {
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer__tagline {
          color: var(--gray-400);
          font-size: var(--font-size-sm);
          margin: 0;
        }

        .footer__description {
          color: var(--gray-300);
          line-height: 1.7;
          font-size: var(--font-size-sm);
        }

        .footer__certifications {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-3);
        }

        .certification-badge {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          background: rgba(255, 107, 53, 0.1);
          color: var(--primary);
          padding: var(--space-2) var(--space-3);
          border-radius: var(--border-radius-full);
          font-size: var(--font-size-xs);
          font-weight: 600;
          border: 1px solid rgba(255, 107, 53, 0.3);
        }

        .footer__title {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: white;
          margin-bottom: var(--space-4);
          position: relative;
        }

        .footer__title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 40px;
          height: 3px;
          background: var(--gradient-primary);
          border-radius: 2px;
        }

        .footer__title i {
          color: var(--primary);
          font-size: var(--font-size-base);
        }

        .footer__links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .footer__link {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          color: var(--gray-300);
          text-decoration: none;
          padding: var(--space-2) 0;
          font-size: var(--font-size-sm);
          transition: all var(--transition-fast);
          position: relative;
        }

        .footer__link::before {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 2px;
          background: var(--gradient-primary);
          transition: width var(--transition-normal);
        }

        .footer__link:hover {
          color: var(--primary);
          padding-left: var(--space-2);
        }

        .footer__link:hover::before {
          width: 30px;
        }

        .footer__link i {
          font-size: var(--font-size-xs);
          color: var(--primary);
          transition: transform var(--transition-fast);
        }

        .footer__link:hover i {
          transform: translateX(3px);
        }

        .footer__features {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          margin-top: var(--space-4);
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          color: var(--gray-300);
          font-size: var(--font-size-sm);
          font-weight: 500;
        }

        .feature-item i {
          color: var(--primary);
          font-size: var(--font-size-base);
          width: 20px;
        }

        .footer__contact {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-4);
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--border-radius-lg);
          text-decoration: none;
          color: inherit;
          transition: all var(--transition-normal);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .contact-item:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
          border-color: rgba(255, 107, 53, 0.3);
        }

        .contact-item--primary:hover {
          background: rgba(255, 107, 53, 0.1);
          color: white;
        }

        .contact-item--whatsapp:hover {
          background: rgba(37, 211, 102, 0.1);
          color: white;
        }

        .contact-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          background: var(--gradient-primary);
          border-radius: var(--border-radius-lg);
          color: white;
          font-size: var(--font-size-lg);
          flex-shrink: 0;
        }

        .contact-item--whatsapp .contact-icon {
          background: linear-gradient(135deg, #25D366, #128C7E);
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
        }

        .contact-label {
          font-size: var(--font-size-xs);
          color: var(--gray-400);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 600;
        }

        .contact-value {
          font-size: var(--font-size-base);
          color: white;
          font-weight: 600;
        }

        .footer__social {
          margin-top: var(--space-6);
        }

        .social-title {
          font-size: var(--font-size-base);
          font-weight: 600;
          margin-bottom: var(--space-4);
          color: white;
        }

        .social-links {
          display: flex;
          gap: var(--space-3);
          flex-wrap: wrap;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: var(--border-radius-lg);
          color: var(--gray-300);
          text-decoration: none;
          transition: all var(--transition-normal);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .social-link:hover {
          background: var(--gradient-primary);
          color: white;
          transform: translateY(-3px);
          box-shadow: var(--shadow-lg);
        }

        .social-link--whatsapp:hover {
          background: linear-gradient(135deg, #25D366, #128C7E);
        }

        .footer__cta {
          background: rgba(255, 107, 53, 0.1);
          border-top: 1px solid rgba(255, 107, 53, 0.2);
          border-bottom: 1px solid rgba(255, 107, 53, 0.2);
          padding: var(--space-12) 0;
          position: relative;
          z-index: 2;
        }

        .cta-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-8);
          flex-wrap: wrap;
        }

        .cta-text h3 {
          font-size: var(--font-size-2xl);
          font-weight: 800;
          color: white;
          margin-bottom: var(--space-2);
        }

        .cta-text p {
          color: var(--gray-300);
          font-size: var(--font-size-base);
          margin: 0;
        }

        .cta-buttons {
          display: flex;
          gap: var(--space-4);
          flex-wrap: wrap;
        }

        .footer__bottom {
          background: rgba(0, 0, 0, 0.3);
          padding: var(--space-6) 0;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          position: relative;
          z-index: 2;
        }

        .footer__bottom-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-6);
          flex-wrap: wrap;
        }

        .footer__copyright p {
          margin: 0;
          color: var(--gray-400);
          font-size: var(--font-size-sm);
        }

        .footer__copyright strong {
          color: var(--primary);
        }

        .footer__legal {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          flex-wrap: wrap;
        }

        .legal-link {
          color: var(--gray-400);
          text-decoration: none;
          font-size: var(--font-size-sm);
          transition: color var(--transition-fast);
        }

        .legal-link:hover {
          color: var(--primary);
        }

        .separator {
          color: var(--gray-600);
          font-size: var(--font-size-xs);
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .footer__grid {
            grid-template-columns: repeat(2, 1fr);
            gap: var(--space-10);
          }

          .cta-content {
            flex-direction: column;
            text-align: center;
            gap: var(--space-6);
          }
        }

        @media (max-width: 768px) {
          .footer__main {
            padding: var(--space-16) 0;
          }

          .footer__grid {
            grid-template-columns: 1fr;
            gap: var(--space-8);
          }

          .footer__cta {
            padding: var(--space-8) 0;
          }

          .cta-text h3 {
            font-size: var(--font-size-xl);
          }

          .cta-buttons {
            width: 100%;
            justify-content: center;
          }

          .cta-buttons .btn {
            flex: 1;
            max-width: 200px;
          }

          .footer__bottom-content {
            flex-direction: column;
            text-align: center;
            gap: var(--space-4);
          }

          .footer__legal {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .footer__certifications {
            flex-direction: column;
            align-items: stretch;
          }

          .certification-badge {
            justify-content: center;
          }

          .social-links {
            justify-content: center;
          }

          .footer__legal {
            flex-direction: column;
            gap: var(--space-2);
          }

          .separator {
            display: none;
          }

          .cta-buttons {
            flex-direction: column;
          }

          .cta-buttons .btn {
            max-width: none;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;