import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../Configfirebase";
import { useMedicines } from "../useMedicines";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const ViewSchedule = () => {
  const navigate = useNavigate();
  const { medicines, loading, error } = useMedicines();
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState({
    medicine_name: "",
    potency: "",
    dosage: "once",
    time: "",
    days: [],
  });
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    if (!selectedId) return;
    const med = medicines.find((m) => m.id === selectedId);
    if (!med) return;
    setForm({
      medicine_name: med.medicine_name || "",
      potency: med.potency || "",
      dosage: med.dosage || "once",
      time: med.time || "",
      days: Array.isArray(med.days) ? med.days : [],
    });
  }, [selectedId, medicines]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleDay = (day) => {
    setForm((prev) => {
      const exists = prev.days.includes(day);
      return {
        ...prev,
        days: exists ? prev.days.filter((d) => d !== day) : [...prev.days, day],
      };
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selectedId) return;
    setSaving(true);
    try {
      const ref = doc(db, "medicine", selectedId);
      await updateDoc(ref, {
        medicine_name: form.medicine_name,
        potency: form.potency,
        dosage: form.dosage,
        time: form.time,
        days: form.days,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this medicine entry?")) return;
    setDeletingId(id);
    try {
      const ref = doc(db, "medicine", id);
      await deleteDoc(ref);
      if (selectedId === id) {
        setSelectedId(null);
      }
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex justify-center px-4 py-6">
      <div className="w-full max-w-5xl">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-semibold tracking-wide text-slate-100">
              Medication Schedule
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              View, update, or remove your saved reminders.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate("/add-medicine")}
              className="rounded-2xl bg-violet-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_12px_30px_rgba(139,92,246,0.6)] hover:bg-violet-400 transition-colors"
            >
              + Add Medication
            </button>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-sky-400 hover:text-sky-300 transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </header>

        {error && (
          <p className="text-xs text-red-400 mb-2">
            Failed to load schedule: {error.message}
          </p>
        )}

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1.1fr)]">
          <section className="rounded-3xl bg-slate-900/80 border border-slate-800 px-4 py-4 sm:px-5 sm:py-5 shadow-[0_18px_50px_rgba(15,23,42,0.9)] overflow-x-auto">
            <h2 className="text-sm font-semibold text-slate-200 mb-3">
              Saved reminders
            </h2>
            {loading ? (
              <p className="text-xs text-slate-400">Loading schedule...</p>
            ) : !medicines.length ? (
              <p className="text-xs text-slate-400">
                No medicines saved yet. Use "Add Medication" to create one.
              </p>
            ) : (
              <table className="min-w-full text-xs sm:text-sm">
                <thead className="text-slate-400 text-left">
                  <tr>
                    <th className="py-2 pr-3 font-medium">Name</th>
                    <th className="py-2 pr-3 font-medium">Dose</th>
                    <th className="py-2 pr-3 font-medium">Dosage</th>
                    <th className="py-2 pr-3 font-medium">Time</th>
                    <th className="py-2 pr-3 font-medium">Days</th>
                    <th className="py-2 pr-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map((med) => (
                    <tr
                      key={med.id}
                      className={`border-t border-slate-800/80 hover:bg-slate-800/70 cursor-pointer ${
                        med.id === selectedId ? "bg-slate-800/80" : ""
                      }`}
                      onClick={() => setSelectedId(med.id)}
                    >
                      <td className="py-2 pr-3 text-slate-100">
                        {med.medicine_name || "-"}
                      </td>
                      <td className="py-2 pr-3 text-slate-300">
                        {med.potency || "-"}
                      </td>
                      <td className="py-2 pr-3 text-slate-300 capitalize">
                        {med.dosage || "-"}
                      </td>
                      <td className="py-2 pr-3 text-slate-300">
                        {med.time || "-"}
                      </td>
                      <td className="py-2 pr-3 text-slate-300">
                        {Array.isArray(med.days) && med.days.length
                          ? med.days.join(", ")
                          : "Everyday"}
                      </td>
                      <td className="py-2 pr-0 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedId(med.id);
                          }}
                          className="mr-2 rounded-xl border border-slate-600 px-2 py-1 text-[11px] font-semibold text-slate-100 hover:border-sky-400 hover:text-sky-300"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(med.id);
                          }}
                          disabled={deletingId === med.id}
                          className="rounded-xl border border-red-500/70 px-2 py-1 text-[11px] font-semibold text-red-300 hover:bg-red-500/10 disabled:opacity-60"
                        >
                          {deletingId === med.id ? "Deleting..." : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          <section className="rounded-3xl bg-slate-900/80 border border-slate-800 px-4 py-4 sm:px-5 sm:py-5 shadow-[0_18px_50px_rgba(15,23,42,0.9)]">
            <h2 className="text-sm font-semibold text-slate-200 mb-3">
              {selectedId ? "Edit reminder" : "Select a reminder"}
            </h2>
            {!selectedId ? (
              <p className="text-xs text-slate-400">
                Choose a row from the table to edit its details.
              </p>
            ) : (
              <form onSubmit={handleUpdate} className="space-y-4 text-xs sm:text-sm">
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-300/80">
                    Name
                  </label>
                  <input
                    type="text"
                    value={form.medicine_name}
                    onChange={(e) => handleChange("medicine_name", e.target.value)}
                    className="w-full rounded-2xl bg-slate-950/70 border border-slate-700 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-300/80">
                    Potency
                  </label>
                  <input
                    type="text"
                    value={form.potency}
                    onChange={(e) => handleChange("potency", e.target.value)}
                    className="w-full rounded-2xl bg-slate-950/70 border border-slate-700 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-300/80">
                    Dosage
                  </label>
                  <select
                    value={form.dosage}
                    onChange={(e) => handleChange("dosage", e.target.value)}
                    className="w-full rounded-2xl bg-slate-950/70 border border-slate-700 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40"
                  >
                    <option value="once">Once a day</option>
                    <option value="twice">Twice a day</option>
                    <option value="thrice">Thrice a day</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-300/80">
                    Time
                  </label>
                  <input
                    type="time"
                    value={form.time}
                    onChange={(e) => handleChange("time", e.target.value)}
                    className="w-full rounded-2xl bg-slate-950/70 border border-slate-700 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-300/80">
                    Days
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DAYS.map((day) => {
                      const selected = form.days.includes(day);
                      return (
                        <button
                          type="button"
                          key={day}
                          onClick={() => toggleDay(day)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors duration-150 ${
                            selected
                              ? "bg-sky-500 text-white border-sky-400 shadow-[0_10px_25px_rgba(56,189,248,0.5)]"
                              : "bg-slate-950/70 text-slate-300 border-slate-700 hover:border-sky-400 hover:text-sky-200"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-sky-400 hover:text-sky-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-2xl bg-linear-to-r from-cyan-400 via-sky-500 to-indigo-500 px-5 py-2 text-xs font-semibold text-slate-950 shadow-[0_14px_40px_rgba(56,189,248,0.55)] hover:shadow-[0_20px_60px_rgba(37,99,235,0.8)] hover:-translate-y-0.5 transition disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save changes"}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default ViewSchedule;
