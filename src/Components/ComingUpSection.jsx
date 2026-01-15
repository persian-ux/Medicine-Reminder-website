import React from "react";
import { useMedicines } from "../useMedicines";

const COLORS = [
	"bg-amber-400",
	"bg-violet-500",
	"bg-sky-500",
	"bg-emerald-500",
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const parseTime = (time) => {
	if (!time) return null;
	const [h, m] = String(time).split(":");
	const hour = parseInt(h || "0", 10);
	const minute = parseInt(m || "0", 10);
	if (Number.isNaN(hour) || Number.isNaN(minute)) return null;
	return { hour, minute };
};

// For a recurring medicine, find the next upcoming datetime (today or coming days).
const getNextOccurrence = (med) => {
	const timeInfo = parseTime(med.time || "");
	if (!timeInfo) return null;

	const now = new Date();
	const activeDays = Array.isArray(med.days) ? med.days : [];

	for (let offset = 0; offset < 7; offset += 1) {
		const candidate = new Date(now);
		candidate.setDate(now.getDate() + offset);
		const dayLabel = DAYS[candidate.getDay()];

		if (activeDays.length && !activeDays.includes(dayLabel)) continue;

		candidate.setHours(timeInfo.hour, timeInfo.minute, 0, 0);

		// Must be in the future relative to now
		if (candidate <= now) continue;

		return candidate;
	}

	return null;
};

const ComingUpSection = () => {
	const { medicines, loading } = useMedicines();

	const upcomingMeds = medicines
		.map((med) => {
			const next = getNextOccurrence(med);
			if (!next) return null;
			return {
				id: med.id,
				name: med.micine_name || med.medicine_name || "Medicine",
				dose: med.potency || "",
				initial: (med.micine_name || med.medicine_name || "M")
					.charAt(0)
					.toUpperCase(),
				time: med.time || "",
				dayLabel: DAYS[next.getDay()],
				when: next,
			};
		})
		.filter(Boolean)
		.sort((a, b) => a.when - b.when)
		.slice(0, 4)
		.map((med, index) => ({
			...med,
			color: COLORS[index % COLORS.length],
		}));

	return (
		<section className="mt-8">
			<h3 className="text-2xl font-semibold text-slate-100 mb-4">
				Coming Up
			</h3>
			<div className="space-y-3">
				{loading && (
					<p className="text-sm text-slate-400">Loading upcoming medicines...</p>
				)}
				{!loading && !upcomingMeds.length && (
					<p className="text-sm text-slate-400">
						No upcoming medicines in the next few days.
					</p>
				)}
				{upcomingMeds.map((med) => (
					<div
						key={med.id}
						className="flex items-center justify-between gap-4 rounded-3xl bg-slate-950/80 border border-slate-800 px-4 py-4 sm:px-5 sm:py-4 shadow-[0_14px_40px_rgba(15,23,42,0.9)]"
					>
						<div className="flex items-center gap-4">
							<div className={`h-12 w-12 rounded-2xl flex items-center justify-center text-white font-semibold text-lg ${med.color}`}>
								{med.initial}
							</div>
							<div>
								<p className="text-base font-semibold text-slate-100">
									{med.name}
								</p>
								<p className="text-xs text-slate-400 mt-0.5">{med.dose}</p>
							</div>
						</div>
						<div className="flex flex-col items-end gap-2 text-right">
							<p className="text-xs font-medium text-slate-400">
								{med.dayLabel}
							</p>
							<p className="text-sm font-semibold text-sky-200">
								{med.time}
							</p>
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default ComingUpSection;
