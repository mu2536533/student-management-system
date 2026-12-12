import styles from "../page.module.css";
import { modules, label } from "../config/modules";

export default function RecordList({ active, rows = {}, filtered = [], search, setSearch, editRow, deleteRow, approveRow }) {
  const item = modules[active];
  if (!item) return null;

  const isStudents = active === "students";
  const students = rows.students ?? [];
  const total = rows[active]?.length ?? 0;
  const studentName = (id) => students.find((student) => student.$id === id)?.fullName || id;
  const show = (row, field) => {
  if (field === "studentId") return studentName(row[field]);
  if (field === "status") {
    const cls = {
      Present: styles.approved,
      Paid: styles.approved,
      Late: styles.pending,
      Partial: styles.pending,
      Absent: styles.danger2,
      Unpaid: styles.danger2,
    }[row.status];
    return <span className={cls}>{row.status || "—"}</span>;
  }
  return row[field] === 0 ? 0 : row[field] || "—";
};
  return (
    <div className={styles.panel}>
      <div className={styles.listHeader}>
        <h2>{item.title} <span>({total})</span></h2>
        <input
          placeholder={`Search ${item.title.toLowerCase()}`}
          value={search ?? ""}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className={styles.hint}>No records found.</p>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                {item.fields.map((field) => (
                  <th key={field}>{field === "studentId" ? "Student" : label(field)}</th>
                ))}
                {isStudents && <th>Approval</th>}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, index) => {
                const approval = row.approval || "approved";
                return (
                  <tr key={row.$id}>
                    <td>{index + 1}</td>
                    {item.fields.map((field) => (
                      <td key={field}>{show(row, field)}</td>
                    ))}
                    {isStudents && (
                      <td>
                        <span className={approval === "pending" ? styles.pending : styles.approved}>
                          {approval}
                        </span>
                      </td>
                    )}
                    <td className={styles.actions}>
                      {isStudents && approval === "pending" && (
                        <button type="button" className={styles.primary} onClick={() => approveRow(row)}>Approve</button>
                      )}
                      <button type="button" className={styles.secondary} onClick={() => editRow(row)}>Edit</button>
                      <button type="button" className={styles.danger} onClick={() => deleteRow(row)}>Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}