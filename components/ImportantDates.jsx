import styles from './ImportantDates.module.css';

const dates = [
    {
        event: 'Call for Paper',
        date: '1 July 2021',
        icon: '📢',
        status: 'done',
    },
    {
        event: 'Early Bird Registration',
        date: '25 November 2021',
        icon: '🐦',
        status: 'done',
    },
    {
        event: 'Full Paper Submission',
        date: '30 November 2021',
        icon: '📄',
        status: 'done',
    },
    {
        event: 'Final Full Paper Submission',
        date: '31 December 2021',
        icon: '✅',
        status: 'done',
    },
    {
        event: 'Normal Registration Deadline',
        date: '15 January 2022',
        icon: '🗓️',
        status: 'done',
    },
    {
        event: 'Conference Days',
        date: '15 – 17 February 2022',
        icon: '🎤',
        status: 'highlight',
    },
];

export default function ImportantDates() {
    return (
        <section id="dates" className={`section ${styles.datesSection}`}>
            <div className="container">
                <div className={styles.layout}>
                    <div className={styles.titleCol}>
                        <p className="section-label">Key Milestones</p>
                        <h2 className="section-title">
                            Important<br /><span>Dates</span>
                        </h2>
                        <div className="divider" />
                        <p className={styles.note}>
                            All deadlines are at 23:59 (GMT+8).<br />
                            Contact <a href="mailto:aicce@usm.my" className={styles.emailLink}>aicce@usm.my</a> for extensions.
                        </p>
                    </div>

                    <div className={styles.timeline}>
                        {dates.map((d, i) => (
                            <div
                                key={i}
                                className={`${styles.item} ${d.status === 'highlight' ? styles.highlight : ''}`}
                            >
                                <div className={styles.dot}>
                                    <span>{d.icon}</span>
                                </div>
                                <div className={styles.content}>
                                    <p className={styles.event}>{d.event}</p>
                                    <p className={styles.date}>{d.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
