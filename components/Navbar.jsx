'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './Navbar.module.css';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Scope', href: '#scope' },
    { label: 'Dates', href: '#dates' },
    { label: 'Publication', href: '#publication' },
    { label: 'Keynote', href: '#keynote' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.inner}`}>
                <a href="#home" className={styles.logo}>
                    <Image
                        src="/Logo.png"
                        alt="AICCE'26 Logo"
                        width={160}
                        height={56}
                        style={{ objectFit: 'contain' }}
                        priority
                    />
                </a>

                <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className={styles.link}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="https://ezconf.usm.my/check_reg.php?CSREF=d2VsUzN6dEZvbXJxbjFkNGJZQWQvZz09"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn-primary ${styles.navCta}`}
                    >
                        Submit Paper
                    </a>
                </div>

                <button
                    className={styles.burger}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ''}`} />
                    <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ''}`} />
                    <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ''}`} />
                </button>
            </div>
        </nav>
    );
}
