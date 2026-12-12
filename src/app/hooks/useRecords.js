"use client";

import { useState } from "react";
import { ID } from "appwrite";
import { tablesDB } from "../../lib/appwrite";
import { databaseId, modules, initialRows, blank } from "../config/modules";

export default function useRecords(setMessage) {
  const [active, setActive] = useState("dashboard");
  const [rows, setRows] = useState(initialRows);
  const [form, setForm] = useState(blank("students"));
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  async function loadData() {
    try {
      const results = await Promise.all(Object.entries(modules).map(async ([name, item]) => {
        const response = await tablesDB.listRows({ databaseId, tableId: item.tableId });
        return [name, response.rows];
      }));
      setRows(Object.fromEntries(results));
    } catch (error) { setMessage(error.message); }
  }

  function reset() {
    setRows(initialRows);
    setActive("dashboard");
  }

  function changeModule(name) {
    setActive(name); setEditingId(null); setSearch(""); setMessage("");
    if (name !== "dashboard") setForm(blank(name));
  }

  async function saveRow(event) {
    event.preventDefault();
    const item = modules[active];
    try {
      if (editingId) {
        await tablesDB.updateRow({ databaseId, tableId: item.tableId, rowId: editingId, data: form });
        setMessage(`${item.title} updated successfully.`);
      } else {
        await tablesDB.createRow({ databaseId, tableId: item.tableId, rowId: ID.unique(), data: form });
        setMessage(`${item.title} saved successfully.`);
      }
      setForm(blank(active)); setEditingId(null); await loadData();
    } catch (error) { setMessage(error.message); }
  }

  function editRow(row) {
    setForm(Object.fromEntries(modules[active].fields.map((field) => [field, row[field] || ""])));
    setEditingId(row.$id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(blank(active));
  }

  async function deleteRow(row) {
    if (!window.confirm("Delete this record permanently?")) return;
    try {
      await tablesDB.deleteRow({ databaseId, tableId: modules[active].tableId, rowId: row.$id });
      setMessage("Record deleted."); await loadData();
    } catch (error) { setMessage(error.message); }
  }
  async function approveRow(row) {
    try {
      await tablesDB.updateRow({
        databaseId,
        tableId: modules[active].tableId,
        rowId: row.$id,
        data: { approval: "approved" },
      });
      setMessage("Student approved.");
      await loadData();
    } catch (error) { setMessage(error.message); }
  }
  const filtered = active === "dashboard" ? [] : (rows[active] || []).filter((row) =>
    modules[active].fields.some((field) => String(row[field] || "").toLowerCase().includes(search.toLowerCase())));

  return { active, rows, form, setForm, editingId, search, setSearch, filtered,
    loadData, reset, changeModule, saveRow, editRow, cancelEdit, deleteRow, approveRow };
}
