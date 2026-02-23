import styles from './About.module.css';

export default function About() {
    return (
        <section id="about" className={`section ${styles.about}`}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.left}>
                        <p className="section-label">About the Conference</p>
                        <h2 className="section-title">
                            Bridging Minds,<br /><span>Building Futures</span>
                        </h2>
                        <div className="divider" />
                        <p className={styles.body}>
                            The School of Civil Engineering (PPKA), Universiti Sains Malaysia was established in 1989. Since then, PPKA has organized numerous seminars, conferences and short courses — encouraging the creation of knowledge, innovativeness and the exchange of ideas.
                        </p>
                        <p className={styles.body}>
                            Following the success of AICCE&apos;19, this conference provides another platform for academics and industries internationally for future collaboration opportunities. AICCE&apos;26 aspires to advocate the integrated use of sustainability and resiliency concepts in natural and built environments, endeavouring towards re-engineering a better future.
                        </p>
                        <div className={styles.logos}>
                            <div className={styles.logoChip}>🏛️ PPKA — USM</div>
                            <div className={styles.logoChip}>📅 Est. 1989</div>
                            <div className={styles.logoChip}>🌏 Int&apos;l Conference</div>
                        </div>
                    </div>

                    <div className={styles.right}>
                        <div className={styles.card}>
                            <div className={styles.cardIcon}>🎯</div>
                            <h3 className={styles.cardTitle}>Who Should Attend?</h3>
                            <p className={styles.cardText}>
                                AICCE&apos;26 cordially invites academics, scientists, engineers, research scholars, government officials, practitioners and postgraduate students from multi-disciplines to submit original and unpublished works.
                            </p>
                        </div>
                        <div className={styles.card}>
                            <div className={styles.cardIcon}>🤝</div>
                            <h3 className={styles.cardTitle}>Past Collaborations</h3>
                            <ul className={styles.list}>
                                <li>GIZ — Geohazard Information Zonation (AICCE-GIZ&apos;12)</li>
                                <li>CIDB — eco-AICCE&apos;15</li>
                                <li>Toyohashi University of Technology — IGNITE-AICCE&apos;17</li>
                                <li>CIDB — AICCE&apos;19</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
