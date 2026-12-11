import styles from "../page.module.css";
import { modules } from "../config/modules";

export default function Nav({ active, changeModule }) {
  return (
    <nav className={styles.nav}>
      <button className={active === "dashboard" ? styles.active : ""} onClick={() => changeModule("dashboard")}>Dashboard</button>
      {Object.entries(modules).map(([name, data]) => (
        <button key={name} className={active === name ? styles.active : ""} onClick={() => changeModule(name)}>{data.title}</button>
      ))}
    </nav>
  );
}