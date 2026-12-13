import Link from "next/link";
import styles from "../page.module.css";

export default function LoginForm({ login, setLogin, signIn, message }) {
  return (
    <main className={styles.loginPage}>
      <section className={styles.loginCard}>
        <p className={styles.eyebrow}>SCHOOL ADMIN</p>
        <h1>Student Management System</h1>
        <p>Sign in to manage your school.</p>
        <form onSubmit={signIn} className={styles.form}>
          <input type="email" placeholder="Email" required onChange={(e) => setLogin({ ...login, email: e.target.value })} />
          <input type="password" placeholder="Password" required onChange={(e) => setLogin({ ...login, password: e.target.value })} />
          <button className={styles.primary}>Login</button>
        </form>
        {message && <p className={styles.message}>{message}</p>}
        <p style={{ marginTop: 16, textAlign: "center" }}>
          you are student   <Link href="/register" style={{color: 'blue'}}>register here!</Link>
        </p>
      </section>
    </main>
  );
}