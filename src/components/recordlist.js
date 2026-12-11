import styles from "../page.module.css";
import { modules, label } from "../config/modules";

export default function RecordList({ active, rows, filtered, search, setSearch, editRow, deleteRow }) {
  const item = modules[active];
  const studentName = (id) => rows.students.find((student) => student.$id === id)?.fullName || id;

  return (
    <div className={styles.panel}>
      <div className={styles.listHeader}>
        <h2>{item.title} <span>({rows[active].length})</span></h2>
        <input placeholder={`Search ${item.title.toLowerCase()}`} value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {filtered.length === 0 ? <p className={styles.hint}>No records found.</p> : filtered.map((row) => (
        <article key={row.$id} className={styles.record}>
          {item.fields.map((field) => (
            <p key={field}><b>{label(field)}:</b> {field === "studentId" ? studentName(row[field]) : row[field] || "—"}</p>
          ))}
          <div>
            <button className={styles.secondary} onClick={() => editRow(row)}>Edit</button>
            <button className={styles.danger} onClick={() => deleteRow(row)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}