import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section id="home" className={styles.hero}>
            {/* Decorative blobs */}
            <div className={styles.blob1} aria-hidden="true" />
            <div className={styles.blob2} aria-hidden="true" />
            <div className={styles.blob3} aria-hidden="true" />

            {/* Grid overlay */}
            <div className={styles.grid} aria-hidden="true" />

            <div className={`container ${styles.content}`}>
                <div className={styles.badge}>
                    <span className={styles.dot} />
                    AWAM International Conference on Civil Engineering
                </div>

                <h1 className={styles.title}>
                    AICCE<span className={styles.titleAccent}>&apos;26</span>
                </h1>

                <p className={styles.theme}>
                    Civil Engineering Excellence for a<br />
                    <span className={styles.themeAccent}>Resilient and Sustainable Tomorrow</span>
                </p>

                <div className={styles.meta}>
                    <div className={styles.metaItem}>
                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>15 – 17 February 2022</span>
                    </div>
                    <div className={styles.separator} aria-hidden="true" />
                    <div className={styles.metaItem}>
                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>Penang, Malaysia</span>
                    </div>
                    <div className={styles.separator} aria-hidden="true" />
                    <div className={styles.metaItem}>
                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <span>Universiti Sains Malaysia</span>
                    </div>
                </div>

                <div className={styles.ctas}>
                    <a
                        href="https://ezconf.usm.my/check_reg.php?CSREF=d2VsUzN6dEZvbXJxbjFkNGJZQWQvZz09"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                    >
                        Submit Paper
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                        </svg>
                    </a>
                    <a href="#about" className="btn-secondary">
                        Learn More
                    </a>
                </div>


            </div>
        </section>
    );
}
