'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './Footer.module.scss';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import { useLanguage, useLocalePath } from '../../contexts/LanguageContext';

const Footer = () => {
  const { t, language } = useLanguage();
  const toLocale = useLocalePath();
  const [copied, setCopied] = useState(false);

  const copyEmail = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const email = 'seilerfranco317@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Brand Section */}
        <div className={styles.brandSection}>
          <div className={styles.brand}>
            <Image
              src="/brand-contorno.svg"
              alt="Franco Seiler — Software Studio"
              width={430}
              height={160}
              className={styles.logo}
              unoptimized
            />
          </div>
          <p className={styles.brandTagline}>{t('footer.tagline')}</p>
          <div className={styles.socials}>
            <a 
              href="https://github.com/Fransei29" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="GitHub"
              className={styles.socialLink}
            >
              <FaGithub />
            </a>
            <a 
              href="https://www.linkedin.com/in/franco-seiler/" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="LinkedIn"
              className={styles.socialLink}
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Navigation Section */}
        <div className={styles.navSection}>
          <h3 className={styles.sectionTitle}>{t('footer.navigation')}</h3>
          <nav className={styles.navLinks}>
            <Link href={toLocale('/')} className={styles.navLink}>
              {t('nav.home')}
            </Link>
            <Link href={toLocale('/projects')} className={styles.navLink}>
              {t('nav.projects')}
            </Link>
            <Link href={toLocale('/services')} className={styles.navLink}>
              {t('nav.services')}
            </Link>
            <Link href={toLocale('/blog')} className={styles.navLink}>
              {t('nav.blog')}
            </Link>
            <Link href={toLocale('/tutorials')} className={styles.navLink}>
              {t('nav.tutorials')}
            </Link>
            <Link href={toLocale('/about')} className={styles.navLink}>
              {t('nav.about')}
            </Link>
            {/* Celu (2026-12-04): la academia destacada entre los links (salió
                de la home en el celu). En desktop sigue en "Aprendé". */}
            <a
              href={`https://bootcamp.francoseiler.com/${language}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.navLink} ${styles.academyLink}`}
            >
              <GraduationCap size={16} strokeWidth={1.75} aria-hidden />
              {t('learn.academyTitle')}
              <ArrowUpRight size={13} aria-hidden />
            </a>
          </nav>
        </div>

        {/* Contact Section */}
        <div className={styles.contactSection}>
          <h3 className={styles.sectionTitle}>{t('footer.contact')}</h3>
          <div className={styles.contactInfo}>
            <a 
              href="mailto:seilerfranco317@gmail.com" 
              className={styles.contactLink}
              onClick={copyEmail}
              title={copied ? 'Copied!' : 'Click to copy email'}
            >
              <span className={styles.emailText}>{copied ? 'Copied!' : 'seilerfranco317@gmail.com'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <p>&copy; 2026 {t('footer.by')}. All rights reserved.</p>
      </div>

      {/* Wordmark de marca, grande y muy tenue, asomando en el borde inferior */}
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG: next/image no lo optimiza */}
      <img
        className={styles.footerWordmark}
        src="/footer-wordmark.svg"
        alt=""
        aria-hidden
        loading="lazy"
      />
    </footer>
  );
};

export default Footer;
