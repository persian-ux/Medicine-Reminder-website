import React from "react";

const features = [
	{
		id: 1,
		title: "Smart Reminders",
		body: "Get notified at the right time, every time.",
	},
	{
		id: 2,
		title: "Track Progress",
		body: "Monitor adherence and build healthy habits.",
	},
	{
		id: 3,
		title: "Health Insights",
		body: "View analytics and insights about your routine.",
	},
];

const DashboardFeatures = () => {
	return (
		<section className="mt-8">
			<div className="grid gap-4 sm:grid-cols-3">
				{features.map((item) => (
					<div
						key={item.id}
						className="rounded-3xl bg-slate-950/80 border border-slate-800 px-4 py-5 shadow-[0_14px_40px_rgba(15,23,42,0.9)] flex flex-col gap-2"
					>
						<h4 className="text-base font-semibold text-slate-100">
							{item.title}
						</h4>
						<p className="text-xs text-slate-400 leading-relaxed">
							{item.body}
						</p>
					</div>
				))}
			</div>
		</section>
	);
};

export default DashboardFeatures;
