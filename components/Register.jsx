import styles from './Register.module.css';

export default function Register() {
    return (
        <section id="register" className={`section ${styles.reg}`}>
            <div className="container">
                <div className={styles.card}>
                    <div className={styles.blob1} aria-hidden="true" />
                    <div className={styles.blob2} aria-hidden="true" />
                    <div className={styles.content}>
                        <p className={styles.label}>Join the Conference</p>
                        <h2 className={styles.title}>
                            Ready to Share Your Research?
                        </h2>
                        <p className={styles.body}>
                            Submit your original and unpublished work to AICCE&apos;26. All accepted papers will be
                            published in the Scopus-indexed Lecture Notes in Civil Engineering (Springer).
                        </p>

                        <div className={styles.fee}>
                            <div className={styles.feeCard}>
                                <span className={styles.feeAmount}>RM 850</span>
                                <span className={styles.feeNote}>per paper (Normal Participant)</span>
                            </div>
                            <div className={styles.feeCard}>
                                <span className={styles.feeAmount}>USD 180</span>
                                <span className={styles.feeNote}>per paper (International)</span>
                            </div>
                        </div>

                        <div className={styles.actions}>
                            <a
                                href="https://ezconf.usm.my/check_reg.php?CSREF=d2VsUzN6dEZvbXJxbjFkNGJZQWQvZz09"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                            >
                                Register & Submit Now
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                                </svg>
                            </a>
                            <a
                                href="/download/2022_AICCE_Tentative_Programme.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary"
                            >
                                View Programme
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
