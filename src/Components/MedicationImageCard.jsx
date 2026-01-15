import React from "react";
import pillsPhoto from "../assets/Pills.jpg";

const MedicationImageCard = () => {
	return (
		<section className="mt-6">
			<div className="rounded-3xl overflow-hidden bg-slate-900/80 border border-slate-800 shadow-[0_18px_50px_rgba(15,23,42,0.9)]">
				<img
					src={pillsPhoto}
					alt="Colorful medication capsules on a dark background"
					className="w-full h-52 sm:h-64 object-cover"
				/>
			</div>
		</section>
	);
};

export default MedicationImageCard;
