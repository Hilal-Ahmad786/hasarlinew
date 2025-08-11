import React from 'react';
import Link from 'next/link';
import { conversions } from '../lib/gtag';

const Footer: React.FC = () => {
  const handlePhoneClick = () => {
    conversions.PHONE_CALL();
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* HAKKIMIZDA */}
        <div className="footer-col">
          <h3>Hasarlı Araç Alan</h3>
          <p>Türkiye genelinde ücretsiz ekspertiz, anında nakit ödeme ve noter işlemleriyle yanınızdayız.</p>
          <div className="footer-certifications">
            <span className="cert-badge">TSEK Onaylı</span>
            <span className="cert-badge">KVKK Uyumlu</span>
          </div>
        </div>

        {/* HIZLI LİNKLER */}
        <div className="footer-col">
          <h3>Hızlı Linkler</h3>
          <ul className="footer-links">
            <li><Link href="/">Ana Sayfa</Link></li>
            <li><Link href="/istanbul/">İstanbul</Link></li>
            <li><Link href="/izmir/">İzmir</Link></li>
            <li><Link href="/antalya/">Antalya</Link></li>
            <li><a href="#sss">SSS</a></li>
          </ul>
        </div>

        {/* HİZMETLERİMİZ */}
        <div className="footer-col">
          <h3>Hizmetlerimiz</h3>
          <ul className="footer-links">
            <li>Hasarlı Araç Alımı</li>
            <li>Kazalı Araç Alımı</li>
            <li>Ücretsiz Ekspertiz</li>
            <li>Noter İşlemleri</li>
            <li>Çekici Hizmeti</li>
          </ul>
        </div>

        {/* İLETİŞİM */}
        <div className="footer-col">
          <h3>İletişim</h3>
          <ul className="footer-contact">
            <li>
              <i className="fas fa-phone-alt"></i>
              <a href="tel:+905369298606" onClick={handlePhoneClick}>
                0 (536) 929 86 06
              </a>
            </li>
            <li>
              <i className="fas fa-envelope"></i>
              <a href="mailto:info@siteniz.com">info@siteniz.com</a>
            </li>
            <li>
              <i className="fas fa-map-marker-alt"></i>
              <span>Ankara / Türkiye</span>
            </li>
            <li>
              <i className="fas fa-clock"></i>
              <span>7/24 Hizmet</span>
            </li>
          </ul>
          
          {/* SOSYAL MEDYA */}
          <div className="social-section">
            <h4>Bizi Takip Edin</h4>
            <div className="social-icons">
              <a href="#" aria-label="Facebook" rel="noopener noreferrer">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" aria-label="Instagram" rel="noopener noreferrer">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" aria-label="YouTube" rel="noopener noreferrer">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://wa.me/905369298606" aria-label="WhatsApp" rel="noopener noreferrer">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>
            © {currentYear} Hasarlı Araç Alan | Tüm hakları saklıdır.
          </p>
          <div className="footer-legal">
            <Link href="/kvkk/">KVKK Aydınlatma Metni</Link>
            <span className="separator">|</span>
            <Link href="/cookie/">Çerez Politikası</Link>
            <span className="separator">|</span>
            <Link href="/sitemap.xml">Site Haritası</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .site-footer {
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          color: #ffffff;
          padding: 60px 0 0;
          margin-top: 80px;
          position: relative;
        }

        .site-footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #FF6B35, #F7931E);
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
          margin-bottom: 40px;
        }

        .footer-col h3 {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 20px;
          color: #FF6B35;
          position: relative;
        }

        .footer-col h3::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 30px;
          height: 2px;
          background: linear-gradient(90deg, #FF6B35, #F7931E);
        }

        .footer-col p {
          font-size: 14px;
          line-height: 1.6;
          color: #cccccc;
          margin-bottom: 15px;
        }

        .footer-certifications {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 15px;
        }

        .cert-badge {
          background: rgba(255, 107, 53, 0.1);
          color: #FF6B35;
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
          border: 1px solid rgba(255, 107, 53, 0.3);
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 12px;
          padding-left: 15px;
          position: relative;
        }

        .footer-links li::before {
          content: '▶';
          position: absolute;
          left: 0;
          color: #FF6B35;
          font-size: 10px;
          top: 2px;
        }

        .footer-links a {
          color: #cccccc;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s ease;
        }

        .footer-links a:hover {
          color: #FF6B35;
        }

        .footer-contact {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-contact li {
          display: flex;
          align-items: center;
          margin-bottom: 15px;
          font-size: 14px;
        }

        .footer-contact i {
          width: 20px;
          color: #FF6B35;
          margin-right: 12px;
          font-size: 16px;
        }

        .footer-contact a {
          color: #cccccc;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-contact a:hover {
          color: #FF6B35;
        }

        .footer-contact span {
          color: #cccccc;
        }

        .social-section {
          margin-top: 25px;
        }

        .social-section h4 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 15px;
          color: #ffffff;
        }

        .social-icons {
          display: flex;
          gap: 12px;
        }

        .social-icons a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          color: #cccccc;
          text-decoration: none;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .social-icons a:hover {
          background: linear-gradient(135deg, #FF6B35, #F7931E);
          color: white;
          transform: translateY(-2px);
        }

        .footer-bottom {
          background: rgba(0, 0, 0, 0.3);
          padding: 25px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .footer-bottom-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-bottom p {
          margin: 0;
          font-size: 14px;
          color: #cccccc;
        }

        .footer-legal {
          display: flex;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .footer-legal a {
          color: #cccccc;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s ease;
        }

        .footer-legal a:hover {
          color: #FF6B35;
        }

        .separator {
          color: rgba(255, 255, 255, 0.3);
          font-size: 12px;
        }

        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 30px;
            text-align: center;
          }

          .footer-bottom-content {
            flex-direction: column;
            text-align: center;
            gap: 15px;
          }

          .footer-legal {
            justify-content: center;
          }

          .social-icons {
            justify-content: center;
          }

          .footer-certifications {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .footer-legal {
            flex-direction: column;
            gap: 10px;
          }

          .separator {
            display: none;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;