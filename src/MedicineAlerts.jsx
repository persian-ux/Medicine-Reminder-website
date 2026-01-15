import React, { useEffect, useRef } from "react";
import { useMedicines } from "./useMedicines";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const getTodayLabel = () => DAYS[new Date().getDay()];

const toMinutes = (time) => {
  if (!time) return null;
  const [h, m] = String(time).split(":");
  const hour = parseInt(h, 10);
  const minute = parseInt(m || "0", 10);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return null;
  return hour * 60 + minute;
};

// Global alert watcher: shows an alert when it's time to take a medicine.
const MedicineAlerts = () => {
  const { medicines, loading } = useMedicines();
  const alertedRef = useRef(new Set());

  useEffect(() => {
    if (loading) return;

    const checkAlerts = () => {
      const now = new Date();
      const today = getTodayLabel();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const dateKey = now.toDateString();

      medicines.forEach((med) => {
        const days = Array.isArray(med.days) ? med.days : [];
        if (days.length && !days.includes(today)) return;

        const minutes = toMinutes(med.time);
        if (minutes === null || minutes !== currentMinutes) return;

        const key = `${dateKey}-${med.id}-${minutes}`;
        if (alertedRef.current.has(key)) return;
        alertedRef.current.add(key);

        const name = med.medicine_name || "your medicine";
        const time = med.time || "now";
        window.alert(`It's time to take ${name} at ${time}. Please take it.`);
      });
    };

    // Run once immediately, then every 60 seconds
    checkAlerts();
    const id = setInterval(checkAlerts, 60 * 1000);
    return () => clearInterval(id);
  }, [medicines, loading]);

  return null; // no UI; just side effects
};

export default MedicineAlerts;
