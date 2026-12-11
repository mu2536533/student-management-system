import styles from "../page.module.css";

export default function Dashboard({ rows }) {
  const stats = [
    ["Students", rows.students.length],
    ["Teachers", rows.teachers.length],
    ["Attendance", rows.attendance.length],
    ["Payments", rows.payments.length],
    ["Grades", rows.grades.length],
  ];
  return (
    <section>
      <h2>Overview</h2>
      <div className={styles.stats}>
        {stats.map(([title, count]) => (
          <article key={title} className={styles.stats}><span>{title}</span><strong>{count}</strong></article>
        ))}
      </div>
      <p className={styles.hint}>Choose a menu above to add or manage records.</p>
    </section>
  );
}