import Image from 'next/image';
import styles from './Footer.module.css';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Scope', href: '#scope' },
    { label: 'Important Dates', href: '#dates' },
    { label: 'Publication', href: '#publication' },
];

const externalLinks = [
    { label: 'Submission Guidelines', href: 'https://aicce.eng.usm.my/submission-guideline/' },
    { label: 'Presentation Guidelines', href: 'https://aicce.eng.usm.my/presentation-guideline/' },
    { label: 'Committee', href: 'https://aicce.eng.usm.my/committee/' },
    { label: 'Keynote Speakers', href: 'https://aicce.eng.usm.my/keynote-speaker/' },
    { label: 'AICCE\'19 Gallery', href: 'https://aicce.eng.usm.my/aicce19-gallery/' },
];

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.inner}`}>
                <div className={styles.brand}>
                    <Image
                        src="/Logo.png"
                        alt="AICCE'26 Logo"
                        width={140}
                        height={50}
                        style={{ objectFit: 'contain', filter: 'brightness(0.9)' }}
                    />
                    <p className={styles.tagline}>
                        Civil Engineering Excellence for a<br />Resilient and Sustainable Tomorrow
                    </p>
                    <p className={styles.address}>
                        School of Civil Engineering (PPKA)<br />
                        Engineering Campus, USM<br />
                        14300 Nibong Tebal, Penang, Malaysia
                    </p>
                    <div className={styles.contacts}>
                        <a href="mailto:aicce@usm.my" className={styles.contact}>
                            ✉️ aicce@usm.my
                        </a>
                        <a href="tel:+60455996204" className={styles.contact}>
                            📞 +604-5996204
                        </a>
                    </div>
                </div>

                <div className={styles.linksCol}>
                    <p className={styles.colTitle}>Navigation</p>
                    <nav className={styles.linkList}>
                        {navLinks.map((l) => (
                            <a key={l.label} href={l.href} className={styles.link}>{l.label}</a>
                        ))}
                    </nav>
                </div>

                <div className={styles.linksCol}>
                    <p className={styles.colTitle}>Resources</p>
                    <nav className={styles.linkList}>
                        {externalLinks.map((l) => (
                            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={styles.link}>{l.label}</a>
                        ))}
                    </nav>
                </div>
            </div>

            <div className={styles.bottom}>
                <div className="container">
                    <p className={styles.copy}>
                        © 2026 AICCE — AWAM International Conference on Civil Engineering. School of Civil Engineering, Universiti Sains Malaysia.
                    </p>
                </div>
            </div>
        </footer>
    );
}
