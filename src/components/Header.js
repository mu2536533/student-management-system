import styles from "../page.module.css";

export default function Header({ signOut }) {
  return (
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>SCHOOL PORTAL</p>
        <h1>Student Management System</h1>
      </div>
      <button className={styles.secondary} onClick={signOut}>Logout</button>
    </header>
  );
}