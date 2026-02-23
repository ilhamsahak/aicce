import styles from './Publication.module.css';

const perks = [
    {
        icon: '📖',
        title: 'Scopus Indexed',
        desc: 'All accepted papers published in Lecture Notes in Civil Engineering (LNCE) — Scopus indexed.',
    },
    {
        icon: '💾',
        title: 'Compendium of Abstracts',
        desc: 'Viewable and downloadable via the conference website for all registered participants.',
    },
    {
        icon: '🏆',
        title: 'Best Presenter Award',
        desc: 'Best presenter in every session will be recognised and awarded at the closing ceremony.',
    },
];

export default function Publication() {
    return (
        <section id="publication" className={`section ${styles.pub}`}>
            <div className="container">
                <div className={styles.header}>
                    <p className="section-label">Publication</p>
                    <h2 className="section-title">
                        Your Research,<br /><span>Globally Visible</span>
                    </h2>
                    <div className="divider" />
                </div>

                <div className={styles.grid}>
                    {perks.map((p) => (
                        <div key={p.title} className={`glass-card ${styles.card}`}>
                            <div className={styles.icon}>{p.icon}</div>
                            <h3 className={styles.title}>{p.title}</h3>
                            <p className={styles.desc}>{p.desc}</p>
                        </div>
                    ))}
                </div>

                <div className={styles.lnce}>
                    <div className={styles.lnceBadge}>
                        <span className={styles.lnceLabel}>Published in</span>
                        <span className={styles.lnceTitle}>Lecture Notes in Civil Engineering</span>
                        <span className={styles.lnceSub}>Springer | Scopus Indexed</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
