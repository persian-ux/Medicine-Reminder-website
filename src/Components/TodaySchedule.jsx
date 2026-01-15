import React, { useCallback, useEffect, useState } from "react";
import { useMedicines } from "../useMedicines";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../Configfirebase";

const COLORS = [
	"bg-sky-500",
	"bg-amber-400",
	"bg-violet-500",
	"bg-emerald-500",
];

const getTodayLabel = () => {
	const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
	return days[new Date().getDay()];
};

const toMinutes = (time) => {
	if (!time) return 0;
	const [h, m] = String(time).split(":");
	return parseInt(h || "0", 10) * 60 + parseInt(m || "0", 10);
};

const StatusPill = ({ variant, children, onClick, disabled }) => {
	if (variant === "filled") {
		return (
			<span className="rounded-2xl bg-violet-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_12px_30px_rgba(129,140,248,0.6)]">
				{children}
			</span>
		);
	}
	if (variant === "missing") {
		return (
			<button
				type="button"
				onClick={onClick}
				className="rounded-2xl bg-amber-400 px-4 py-2 text-xs font-semibold text-amber-900 shadow-[0_12px_30px_rgba(251,191,36,0.5)] hover:bg-amber-300"
			>
				{children}
			</button>
		);
	}
	return (
		<button
			type="button"
			disabled={disabled}
			onClick={onClick}
			className="rounded-2xl bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-600 border border-violet-200 hover:bg-violet-100 hover:border-violet-300 disabled:opacity-60"
		>
			{children}
		</button>
	);
};

const TodaySchedule = () => {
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

	const todayStr = now.toISOString().slice(0, 10);

	const handleTake = useCallback(async (id) => {
		try {
			const ref = doc(db, "medicine", id);
			await updateDoc(ref, {
				lastTakenDate: todayStr,
				lastTakenAt: serverTimestamp(),
			});
		} catch (err) {
			console.error("Failed to mark medicine as taken", err);
		}
	}, [todayStr]);

	const todayMeds = medicines
		.filter((med) => {
			const days = med.days || [];
			return !days.length || days.includes(today);
		})
		.map((med, index) => {
			const timeStr = med.time || "";
			const minutes = toMinutes(timeStr);
			const takenToday = med.lastTakenDate === todayStr;
			const isMissing = !takenToday && minutes && minutes < nowMinutes;

			let status = "Take";
			let statusVariant = "outline";
			if (takenToday) {
				status = "Taken";
				statusVariant = "filled";
			} else if (isMissing) {
				status = "Missing";
				statusVariant = "missing";
			}

			return {
				id: med.id,
				name: med.medicine_name || "Medicine",
				dose: med.potency || "",
				initial: (med.medicine_name || "M").charAt(0).toUpperCase(),
				time: timeStr,
				status,
				statusVariant,
				color: COLORS[index % COLORS.length],
			};
		});

	return (
		<section className="mt-8">
			<h3 className="text-2xl font-semibold text-slate-100 mb-4">
				Today&apos;s Schedule
			</h3>
			<div className="space-y-3">
				{loading && (
					<p className="text-sm text-slate-400">Loading today&apos;s medicines...</p>
				)}
				{!loading && !todayMeds.length && (
					<p className="text-sm text-slate-400">
						No medicines scheduled for today yet.
					</p>
				)}
				{todayMeds.map((med) => (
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
							<p className="text-sm font-semibold text-sky-200">
								{med.time}
							</p>
							<StatusPill
								variant={med.statusVariant}
								disabled={med.statusVariant === "filled"}
								onClick={() => handleTake(med.id)}
							>
								{med.status}
							</StatusPill>
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default TodaySchedule;
