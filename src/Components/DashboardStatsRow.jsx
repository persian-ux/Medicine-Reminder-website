import React, { useEffect, useState } from "react";
import { useMedicines } from "../useMedicines";

const getTodayLabel = () => {
	const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
	return days[new Date().getDay()];
};

const toMinutes = (time) => {
	if (!time) return 0;
	const [h, m] = String(time).split(":");
	return parseInt(h || "0", 10) * 60 + parseInt(m || "0", 10);
};

const DashboardStatsRow = () => {
	const { medicines, loading } = useMedicines();
	const [now, setNow] = useState(new Date());

	useEffect(() => {
		const id = setInterval(() => {
			setNow(new Date());
		}, 60 * 1000);
		return () => clearInterval(id);
	}, []);

	const today = getTodayLabel();
	const nowMinutes = toMinutes(
		`${now.getHours().toString().padStart(2, "0")}:${now
			.getMinutes()
			.toString()
			.padStart(2, "0")}`
	);

	const todayMeds = medicines.filter((med) => {
		const days = med.days || [];
		return !days.length || days.includes(today);
	});

	const todayStr = new Date().toISOString().slice(0, 10);

	const takenToday = todayMeds.filter((med) => med.lastTakenDate === todayStr);

	const pastMeds = todayMeds.filter((med) => {
		const minutes = toMinutes(med.time || "");
		return minutes && minutes < nowMinutes;
	});

	const upcomingMeds = todayMeds.filter((med) => {
		const minutes = toMinutes(med.time || "");
		return minutes > nowMinutes;
	});

	// Missing = should have been taken already today but not marked taken
	const missingMeds = pastMeds.filter(
		(med) => !takenToday.some((t) => t.id === med.id)
	);

	const stats = [
		{
			label: "Total Today",
			value: loading ? "-" : String(todayMeds.length),
			color: "bg-emerald-100 text-emerald-700",
		},
		{
			label: "Taken Today",
			value: loading ? "-" : String(takenToday.length),
			color: "bg-violet-100 text-violet-700",
		},
		{
			label: "Upcoming",
			value: loading ? "-" : String(upcomingMeds.length),
			color: "bg-sky-100 text-sky-700",
		},
		{
			label: "Missing",
			value: loading ? "-" : String(missingMeds.length),
			color: "bg-amber-100 text-amber-700",
		},
	];

	return (
		<section className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
			{stats.map((item) => (
				<div
					key={item.label}
					className="rounded-3xl bg-slate-900/80 border border-slate-800/80 px-4 py-4 flex flex-col gap-1"
				>
					<span
						className={`inline-flex w-fit rounded-2xl px-3 py-1 text-xs font-semibold ${item.color}`}
					>
						{item.value}
					</span>
					<p className="text-xs sm:text-sm text-slate-300/90 mt-1">
						{item.label}
					</p>
				</div>
			))}
		</section>
	);
};

export default DashboardStatsRow;
