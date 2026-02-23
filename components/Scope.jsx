import styles from './Scope.module.css';

const themes = [
    { icon: '🏗️', label: 'Structural Engineering' },
    { icon: '🌍', label: 'Geotechnical Engineering' },
    { icon: '♻️', label: 'Environmental Engineering' },
    { icon: '🛣️', label: 'Highway Engineering' },
    { icon: '🚦', label: 'Transportation & Traffic Engineering' },
    { icon: '💧', label: 'Water Resources Engineering' },
    { icon: '🏢', label: 'Construction Management' },
    { icon: '🌱', label: 'Sustainable Infrastructure' },
    { icon: '🌊', label: 'Coastal Engineering' },
    { icon: '🚨', label: 'Disaster Management' },
    { icon: '⚡', label: 'Earthquake Engineering' },
    { icon: '📡', label: 'Geomatic Engineering' },
    { icon: '✅', label: 'Quality & Professionalism in Construction' },
];

export default function Scope() {
    return (
        <section id="scope" className={`section ${styles.scope}`}>
            <div className="container">
                <div className={styles.header}>
                    <p className="section-label">Conference Theme</p>
                    <h2 className="section-title">
                        Sustainability &amp; Resiliency:<br />
                        <span>Re-Engineering the Future</span>
                    </h2>
                    <div className="divider" />
                    <p className={`section-subtitle ${styles.subtitle}`}>
                        The scope of AICCE&apos;26 includes, but is not limited to, the following research sub-themes:
                    </p>
                </div>

                <div className={styles.grid}>
                    {themes.map((t) => (
                        <div key={t.label} className={`glass-card ${styles.chip}`}>
                            <span className={styles.chipIcon}>{t.icon}</span>
                            <span className={styles.chipLabel}>{t.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
