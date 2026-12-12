"use client";

import { useState } from "react";
import styles from "./page.module.css";
import useAuth from "./hooks/useAuth";
import useRecords from "./hooks/useRecords";
import LoginForm from "./components/LoginForm";
import Header from "./components/Header";
import Nav from "./components/Nav";
import Dashboard from "./components/Dashboard";
import RecordForm from "./components/RecordForm";
import RecordList from "./components/RecordList";

export default function Home() {
  const [message, setMessage] = useState("");
  const records = useRecords(setMessage);
  const auth = useAuth({ setMessage, onLoggedIn: records.loadData, onLoggedOut: records.reset });

  if (auth.checking) return null;

  if (!auth.user) {
    return <LoginForm login={auth.login} setLogin={auth.setLogin} signIn={auth.signIn} message={message} />;
  }

  return (
    <main className={styles.app}>
      <Header signOut={auth.signOut} />
      <Nav active={records.active} changeModule={records.changeModule} />
      {message && <p className={styles.message}>{message}</p>}
      {records.active === "dashboard" ? (
        <Dashboard rows={records.rows} />
      ) : (
        <section className={styles.workspace}>
          <RecordForm active={records.active} form={records.form} setForm={records.setForm}
            editingId={records.editingId} rows={records.rows} saveRow={records.saveRow} cancelEdit={records.cancelEdit} />
          <RecordList active={records.active} rows={records.rows} filtered={records.filtered}
  search={records.search} setSearch={records.setSearch} editRow={records.editRow}
  deleteRow={records.deleteRow} approveRow={records.approveRow} />
        </section>
      )}
    </main>
  );
}