import React from "react";
import { useNavigate } from "react-router-dom";
import medicationHero from "../assets/medicine-reminder.jpg";

const DashboardHero = () => {
	const navigate = useNavigate();

	return (
		<section className="bg-slate-900/80 rounded-3xl px-6 py-6 sm:px-8 sm:py-7 shadow-[0_18px_50px_rgba(15,23,42,0.9)] border border-slate-800/80 overflow-hidden relative">
			<div className="grid gap-6 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center relative z-10">
				<div>
					<div className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2 mb-4 border border-slate-700">
						<p className="text-sm font-medium tracking-wide text-sky-300">
							Your Health Companion
						</p>
					</div>
					<h2 className="text-2xl sm:text-3xl font-semibold text-sky-100 mb-3 leading-snug">
						Never Miss Your
						<br />
						<span className="text-sky-300">Medicine Again</span>
					</h2>
					<p className="text-sm sm:text-base text-slate-300/90 max-w-xl mb-6 leading-relaxed">
						Stay on track with your medication schedule. Simple reminders,
						better health outcomes.
					</p>
					<div className="flex flex-col sm:flex-row gap-3">
						<button
							className="inline-flex justify-center rounded-2xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(139,92,246,0.6)] hover:bg-violet-400 transition-colors"
							onClick={() => navigate("/add-medicine")}
						>
							+ Add Medication
						</button>
						<button
							className="inline-flex justify-center rounded-2xl border border-slate-600/80 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 hover:border-sky-400 hover:text-sky-300 transition-colors"
							onClick={() => navigate("/schedule")}
						>
							View Schedule
						</button>
					</div>
				</div>
				<div className="hidden sm:flex justify-end">
					<div className="relative h-32 w-40 md:h-40 md:w-60">
						<div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-sky-400/30 via-emerald-300/20 to-transparent blur-xl" />
						<img
							src={medicationHero}
							alt="Medication reminder illustration with phone and pills"
							className="relative h-full w-full object-contain drop-shadow-xl"
						/>
					</div>
				</div>
			</div>
		</section>
	);
};

export default DashboardHero;
