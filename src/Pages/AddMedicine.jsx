import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../Configfirebase";

const emptyMedicine = {
	name: "",
	potency: "",
	dosage: "once",
	times: [""],
	days: [],
};

const AddMedicine = () => {
	const [medicines, setMedicines] = useState([emptyMedicine]);
	const [saving, setSaving] = useState(false);
	const navigate = useNavigate();

	const updateField = (index, field, value) => {
		setMedicines((prev) => {
			const copy = [...prev];
			copy[index] = { ...copy[index], [field]: value };
			return copy;
		});
	};

	const addMore = () => {
		setMedicines((prev) => [...prev, emptyMedicine]);
	};

	const handleDosageChange = (index, value) => {
		const counts = {
			once: 1,
			twice: 2,
			thrice: 3,
		};
		const timeCount = counts[value] ?? 1;
		setMedicines((prev) => {
			const copy = [...prev];
			const existing = copy[index].times || [""];
			const newTimes = Array.from({ length: timeCount }, (_, i) => existing[i] || "");
			copy[index] = {
				...copy[index],
				dosage: value,
				times: newTimes,
			};
			return copy;
		});
	};

	const updateTime = (medIndex, timeIndex, value) => {
		setMedicines((prev) => {
			const copy = [...prev];
			const times = copy[medIndex].times ? [...copy[medIndex].times] : [""];
			times[timeIndex] = value;
			copy[medIndex] = { ...copy[medIndex], times };
			return copy;
		});
	};

	const toggleDay = (index, day) => {
		setMedicines((prev) => {
			const copy = [...prev];
			const currentDays = copy[index].days || [];
			copy[index] = {
				...copy[index],
				days: currentDays.includes(day)
					? currentDays.filter((d) => d !== day)
					: [...currentDays, day],
			};
			return copy;
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setSaving(true);
		try {
			// Prepare Firestore writes for each medicine/time combination
			const payloads = [];
			medicines.forEach((med) => {
				if (!med.name || !med.potency) return;
				const times = med.times && med.times.length ? med.times : [""];
				times.forEach((time) => {
					payloads.push({
						medicine_name: med.name,
						potency: med.potency,
						dosage: med.dosage,
						time,
						days: med.days,
						createdAt: serverTimestamp(),
					});
				});
			});

			if (!payloads.length) {
				setSaving(false);
				return;
			}

			const colRef = collection(db, "medicine");
			await Promise.all(payloads.map((data) => addDoc(colRef, data)));
			navigate("/dashboard", { replace: true });
		} finally {
			setSaving(false);
		}
	};

	return (
		<div className="min-h-screen bg-slate-950 text-slate-50 flex justify-center px-4 py-6">
			<div className="w-full max-w-3xl">
				<header className="flex items-center justify-between mb-6">
					<h1 className="text-xl font-semibold tracking-wide text-slate-100">
						Add Medication
					</h1>
					<button
						type="button"
						onClick={() => navigate("/dashboard")}
						className="text-sm text-sky-300 hover:text-sky-200"
					>
						Back to dashboard
					</button>
				</header>
				<form
					onSubmit={handleSubmit}
					className="space-y-6 bg-slate-900/80 border border-slate-800 rounded-3xl px-6 py-6 sm:px-8 sm:py-8 shadow-[0_18px_50px_rgba(15,23,42,0.9)] overflow-y-auto max-h-[80vh]"
				>
					{medicines.map((med, index) => (
						<div
							key={index}
							className="rounded-2xl bg-slate-950/70 border border-slate-800 px-4 py-4 sm:px-5 sm:py-5 space-y-4"
						>
							<div className="flex items-center justify-between">
								<h2 className="text-sm font-semibold text-slate-100">
									Medicine {index + 1}
								</h2>
							</div>
							<div className="grid gap-4 sm:grid-cols-2">
								<div className="space-y-1.5">
									<label className="block text-xs font-medium uppercase tracking-wide text-slate-300/80">
										Name
									</label>
									<input
										type="text"
										value={med.name}
										onChange={(e) => updateField(index, "name", e.target.value)}
										placeholder="e.g. Aspirin"
										className="w-full rounded-2xl bg-slate-950/70 border border-slate-700 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40"
									/>
								</div>
								<div className="space-y-1.5">
									<label className="block text-xs font-medium uppercase tracking-wide text-slate-300/80">
										Potency
									</label>
									<input
										type="text"
										value={med.potency}
										onChange={(e) => updateField(index, "potency", e.target.value)}
										placeholder="e.g. 500mg"
										className="w-full rounded-2xl bg-slate-950/70 border border-slate-700 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40"
									/>
								</div>
								<div className="space-y-1.5">
									<label className="block text-xs font-medium uppercase tracking-wide text-slate-300/80">
										Dosage
									</label>
									<select
										value={med.dosage}
										onChange={(e) => handleDosageChange(index, e.target.value)}
										className="w-full rounded-2xl bg-slate-950/70 border border-slate-700 px-4 py-2.5 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40"
									>
										<option value="once">Once a day</option>
										<option value="twice">Twice a day</option>
										<option value="thrice">Thrice a day</option>
									</select>
								</div>
								<div className="space-y-1.5">
									<label className="block text-xs font-medium uppercase tracking-wide text-slate-300/80">
										Time{med.times && med.times.length > 1 ? "s" : ""}
									</label>
									<div className="grid gap-2 sm:grid-cols-2">
										{(med.times || [""]).map((timeValue, tIndex) => (
											<input
												key={tIndex}
												type="time"
												value={timeValue}
												onChange={(e) =>
													updateTime(index, tIndex, e.target.value)
												}
												className="w-full rounded-2xl bg-slate-950/70 border border-slate-700 px-4 py-2.5 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40"
											/>
										))}
									</div>
								</div>
								<div className="space-y-1.5 sm:col-span-2">
									<label className="block text-xs font-medium uppercase tracking-wide text-slate-300/80">
										Days
									</label>
									<div className="flex flex-wrap gap-2">
										{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
											(day) => {
												const selected = med.days?.includes(day);
												return (
													<button
														type="button"
														key={day}
														onClick={() => toggleDay(index, day)}
														className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors duration-150 ${
															selected
																? "bg-sky-500 text-white border-sky-400 shadow-[0_10px_25px_rgba(56,189,248,0.5)]"
																: "bg-slate-950/70 text-slate-300 border-slate-700 hover:border-sky-400 hover:text-sky-200"
														}`}
													>
														{day}
													</button>
												);
										}
										)}
									</div>
								</div>
							</div>
						</div>
					))}
					<button
						type="button"
						onClick={addMore}
						className="mt-1 inline-flex rounded-2xl border border-dashed border-sky-400/70 bg-slate-900/60 px-4 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-950/40 transition-colors"
					>
						+ Add more medicine
					</button>
					<div className="pt-2 flex justify-end">
						<button
							type="submit"
							disabled={saving}
							className="inline-flex justify-center rounded-2xl bg-linear-to-r from-cyan-400 via-sky-500 to-indigo-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_14px_40px_rgba(56,189,248,0.55)] hover:shadow-[0_20px_60px_rgba(37,99,235,0.8)] hover:-translate-y-0.5 transition disabled:opacity-60 disabled:cursor-not-allowed"
						>
							{saving ? "Saving..." : "Save schedule"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AddMedicine;
