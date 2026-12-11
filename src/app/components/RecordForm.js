import styles from "../page.module.css";
import { modules, label } from "../config/modules";

export default function RecordForm({ active, form, setForm, editingId, rows, saveRow, cancelEdit }) {
  
  const item = modules[active];
if (!item) return null;
  const update = (field, value) => setForm({ ...form, [field]: value });

  return (
    <div className={styles.panel}>
     <h2>{editingId ? `Edit ${item.singular}` : `Add ${item.singular}`}</h2>      <form onSubmit={saveRow} className={styles.form}>
        {item.fields.map((field) => {
          if (field === "studentId") {
            return (
              <select key={field} required value={form[field]} onChange={(e) => update(field, e.target.value)}>
                <option value="">Select student</option>
                {rows.students.map((student) => (
                  <option key={student.$id} value={student.$id}>{student.fullName} — {student.grade}</option>
                ))}
              </select>
            );
          }
          if (field === "status") {
            return (
              <select key={field} required value={form[field]} onChange={(e) => update("status", e.target.value)}>
                <option value="">Select status</option>
                {active === "attendance"
                  ? <><option>Present</option><option>Absent</option><option>Late</option></>
                  : <><option>Paid</option><option>Unpaid</option><option>Partial</option></>}
              </select>
            );
          }
          const type = field === "email" ? "email" : field.endsWith("Date") ? "date" : ["score", "amount", "salary"].includes(field) ? "number" : "text";
          return (
            <input key={field} type={type} placeholder={label(field)}
              required={!["phone", "guardianName", "guardianPhone", "salary", "note"].includes(field)}
              value={form[field]} onChange={(e) => update(field, e.target.value)} />
          );
        })}
        <button className={styles.primary}>{editingId ? "Update record" : "Save record"}</button>
        {editingId && <button type="button" className={styles.secondary} onClick={cancelEdit}>Cancel</button>}
      </form>
    </div>
  );
}