import styles from "../page.module.css";
import { modules, label } from "../config/modules";

const STATUS_OPTIONS = {
  attendance: ["Present", "Absent", "Late"],
  payments: ["Paid", "Unpaid", "Partial"],
};

const NUMBER_FIELDS = ["score", "amount", "salary"];
const OPTIONAL_FIELDS = ["phone", "guardianName", "guardianPhone", "salary", "note"];

export default function RecordForm({ active, form = {}, setForm, editingId, rows = {}, saveRow, cancelEdit }) {
  const item = modules[active];
  if (!item) return null; // Dashboard irratti form hin mul'atu

  const update = (field, value) => setForm({ ...form, [field]: value });
  const name = item.singular.charAt(0).toUpperCase() + item.singular.slice(1);
  const students = rows.students ?? [];
  const statusOptions = STATUS_OPTIONS[active] ?? [];

  return (
    <div className={styles.panel}>
      <h2>{editingId ? `Edit ${name}` : `Add ${name}`}</h2>
      <form onSubmit={saveRow} className={styles.form}>
        {item.fields.map((field) => {
          if (field === "studentId") {
            return (
              <select key={field} required value={form[field] ?? ""} onChange={(e) => update(field, e.target.value)}>
                <option value="">Select student</option>
                {students.map((student) => (
                  <option key={student.$id} value={student.$id}>
                    {student.fullName} — {student.grade}
                  </option>
                ))}
              </select>
            );
          }

          if (field === "status") {
            return (
              <select key={field} required value={form[field] ?? ""} onChange={(e) => update(field, e.target.value)}>
                <option value="">Select status</option>
                {statusOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            );
          }

          const type =
            field === "email" ? "email"
            : field.endsWith("Date") ? "date"
            : NUMBER_FIELDS.includes(field) ? "number"
            : "text";

          return (
            <input
              key={field}
              type={type}
              placeholder={label(field)}
              required={!OPTIONAL_FIELDS.includes(field)}
              value={form[field] ?? ""}
              onChange={(e) => update(field, e.target.value)}
            />
          );
        })}

        <button type="submit" className={styles.primary}>
          {editingId ? "Update record" : "Save record"}
        </button>
        {editingId && (
          <button type="button" className={styles.secondary} onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}