"use client";

import { useState } from "react";
import Link from "next/link";
import { ID } from "appwrite";
import styles from "../page.module.css";
import { tablesDB } from "../../lib/appwrite";
import { databaseId, modules, blank, label } from "../config/modules";

export default function Register() {
  const item = modules.students;
  const [form, setForm] = useState(blank("students"));
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);

  const update = (field, value) => setForm({ ...form, [field]: value });

  async function submit(event) {
    event.preventDefault();
    setSending(true);
    setMessage("");
    try {
      await tablesDB.createRow({
        databaseId,
        tableId: item.tableId,
        rowId: ID.unique(),
        data: { ...form, approval: "pending" },
      });
      setDone(true);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <main className={styles.app}>
        <div className={styles.panel}>
          <h2>your registration has been submitted ✅</h2>
          <p> The Student will be registered after admin approval.</p>
          <Link href="/">go to the next page.</Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.app}>
      <div className={styles.panel}>
        <h2>Student Registration</h2>
        <form onSubmit={submit} className={styles.form}>
          {item.fields.map((field) => {
            const type = field === "email" ? "email"
              : field.endsWith("Date") ? "date"
              : ["score", "amount", "salary"].includes(field) ? "number" : "text";
            return (
              <input key={field} type={type} placeholder={label(field)}
                required={!["phone", "guardianName", "guardianPhone", "salary", "note"].includes(field)}
                value={form[field]} onChange={(e) => update(field, e.target.value)} />
            );
          })}
          <button className={styles.primary} disabled={sending}>
            {sending ? "Ergaa jira..." : "Register"}
          </button>
        </form>
        {message && <p className={styles.message}>{message}</p>}
      </div>
    </main>
  );
}