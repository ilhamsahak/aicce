import styles from './Stats.module.css';

const stats = [
    {
        icon: '📚',
        value: 'Scopus',
        label: 'Indexed Publication',
        desc: 'All accepted papers published in Lecture Notes in Civil Engineering',
        color: 'purple',
    },
    {
        icon: '🌐',
        value: '13+',
        label: 'Research Themes',
        desc: 'Covering structural, geotechnical, environmental, coastal engineering & more',
        color: 'orange',
    },
    {
        icon: '🎓',
        value: '3-Day',
        label: 'International Event',
        desc: 'Academics, researchers, engineers and practitioners from around the world',
        color: 'teal',
    },
];

export default function Stats() {
    return (
        <section className={`section ${styles.stats}`}>
            <div className="container">
                <div className={styles.grid}>
                    {stats.map((s) => (
                        <div key={s.label} className={`glass-card ${styles.card} ${styles[s.color]}`}>
                            <div className={styles.icon}>{s.icon}</div>
                            <div className={styles.value}>{s.value}</div>
                            <div className={styles.label}>{s.label}</div>
                            <p className={styles.desc}>{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
