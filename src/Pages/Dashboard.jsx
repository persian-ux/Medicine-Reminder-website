import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { app } from "../Configfirebase";
import DashboardHero from "../Components/DashboardHero";
import MedicationImageCard from "../Components/MedicationImageCard";
import DashboardStatsRow from "../Components/DashboardStatsRow";
import TodaySchedule from "../Components/TodaySchedule";
import ComingUpSection from "../Components/ComingUpSection";
import DashboardFeatures from "../Components/DashboardFeatures";
import dashboardIcon from "../assets/take-medicine.png";

const Dashboard = () => {
	const navigate = useNavigate();
	const auth = getAuth(app);
	const [userName, setUserName] = useState("Loading...");
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		const unsub = onAuthStateChanged(auth, (user) => {
			if (user) {
				setUserName(user.displayName || user.email || "User");
			} else {
				setUserName("Guest");
			}
		});
		return () => unsub();
	}, [auth]);

	return (
		<div className="min-h-screen bg-slate-950 text-slate-50 flex justify-center px-4 py-6">
			<div className="w-full max-w-3xl">
				<header className="flex items-center justify-between mb-5">
					<div className="flex items-center gap-2">
						<img
							src={dashboardIcon}
							alt="Medication reminder icon"
							className="hidden sm:block h-8 w-8 rounded-full object-cover"
						/>
						<h1 className="text-xl font-semibold tracking-wide text-slate-100">
							dashboard
						</h1>
					</div>
					<div className="relative">
						<button
							type="button"
							onClick={() => setMenuOpen((prev) => !prev)}
							className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 border border-slate-700 px-3 py-1.5 text-sm text-slate-100 hover:border-sky-400 hover:text-sky-200 transition-colors"
						>
							<span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-xs font-semibold text-white">
								{userName.charAt(0).toUpperCase()}
							</span>
							<span className="max-w-[120px] truncate">{userName}</span>
							<svg
								className={`h-3 w-3 transition-transform ${menuOpen ? "rotate-180" : "rotate-0"}`}
								viewBox="0 0 10 6"
								aria-hidden="true"
							>
								<path
									fill="currentColor"
									d="M1 1.25 5 5l4-3.75"
								/>
							</svg>
						</button>
						<div
							className={`absolute right-0 mt-2 w-32 origin-top-right rounded-2xl bg-slate-900/95 border border-slate-700 shadow-[0_18px_45px_rgba(15,23,42,0.9)] overflow-hidden transition-all duration-200 ${
								menuOpen
									? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
									: "opacity-0 scale-95 -translate-y-1 pointer-events-none"
							}`}
						>
							<button
								type="button"
								onClick={async () => {
									setMenuOpen(false);
									await signOut(auth);
									navigate("/login", { replace: true });
								}}
								className="w-full px-4 py-2 text-left text-xs text-slate-100 hover:bg-slate-800/90 transition-colors"
							>
								Sign out
							</button>
						</div>
					</div>
				</header>
				<main className="space-y-2 overflow-y-auto pb-10">
					<DashboardHero />
					<MedicationImageCard />
					<DashboardStatsRow />
					<TodaySchedule />
					<ComingUpSection />
					<DashboardFeatures />
				</main>
			</div>
		</div>
	);
};

export default Dashboard;
