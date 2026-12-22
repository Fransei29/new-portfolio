'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './Footer.module.scss';
import { FaGithub, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import { useLanguage, useLocalePath } from '../../contexts/LanguageContext';

const SOCIALS = [
  { href: 'https://www.instagram.com/francoseilersoftware/', label: 'Instagram', Icon: FaInstagram },
  { href: 'https://www.linkedin.com/in/franco-seiler/', label: 'LinkedIn', Icon: FaLinkedin },
  { href: 'https://github.com/Fransei29', label: 'GitHub', Icon: FaGithub },
];

// Enlaces a las páginas de servicio (SEO: sin esto quedaban huérfanas).
const SERVICE_LINKS = [
  { slug: 'custom-software-development', es: 'Software a medida', en: 'Custom software development' },
  { slug: 'custom-ai-solutions', es: 'Soluciones de IA y chatbots', en: 'Custom AI solutions' },
  { slug: 'mvp-development', es: 'Desarrollo de MVP', en: 'MVP development' },
  { slug: 'saas-development', es: 'Desarrollo SaaS', en: 'SaaS development' },
  { slug: 'custom-web-development', es: 'Páginas web a medida', en: 'Custom web development' },
  { slug: 'custom-crm-development', es: 'Sistemas de gestión a medida', en: 'Custom CRM development' },
  { slug: 'ai-automation', es: 'Automatización con IA', en: 'Business process automation' },
  { slug: 'software-development-cordoba', es: 'Desarrollo de software en Córdoba', en: 'Software development in Córdoba' },
  { slug: 'nearshore-software-development', es: 'Desarrollo nearshore', en: 'Nearshore software development' },
];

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
            {/* Academia y YouTube destacados entre los links (celu y desktop). */}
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
            <a
              href="https://www.youtube.com/@francoseiler1710"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.navLink} ${styles.academyLink}`}
            >
              <FaYoutube size={15} aria-hidden />
              YouTube
              <ArrowUpRight size={13} aria-hidden />
            </a>
          </nav>
        </div>

        {/* Services Section */}
        <div className={styles.navSection}>
          <h3 className={styles.sectionTitle}>{language === 'es' ? 'Servicios' : 'Services'}</h3>
          <nav className={styles.navLinks} aria-label={language === 'es' ? 'Servicios' : 'Services'}>
            {SERVICE_LINKS.map((s) => (
              <Link key={s.slug} href={toLocale(`/services/${s.slug}`)} className={styles.navLink}>
                {language === 'es' ? s.es : s.en}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact Section */}
        <div className={styles.contactSection}>
          <h3 className={styles.sectionTitle}>{t('footer.contact')}</h3>
          {/* Mail y redes, cada uno con ícono y nombre (celu y desktop). */}
          <div className={styles.contactInfo}>
            <a
              href="mailto:seilerfranco317@gmail.com"
              className={styles.contactLink}
              onClick={copyEmail}
              title={copied ? 'Copied!' : 'Click to copy email'}
            >
              <HiOutlineMail className={styles.contactIcon} aria-hidden />
              <span className={styles.emailText}>{copied ? 'Copied!' : 'seilerfranco317@gmail.com'}</span>
            </a>
            {SOCIALS.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <Icon className={styles.contactIcon} aria-hidden />
                {label}
              </a>
            ))}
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
