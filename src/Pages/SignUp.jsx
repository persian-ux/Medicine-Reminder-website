import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { app } from "../Configfirebase";

const SignUp = () => {
	const [showPassword, setShowPassword] = useState(false);
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const navigate = useNavigate();
	const auth = getAuth(app);

	return (
		<div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4 relative overflow-hidden">
			{/* Animated background blobs */}
			<div className="pointer-events-none absolute -left-40 -top-32 h-80 w-80 rounded-full bg-cyan-500/25 blur-3xl animate-pulse" />
			<div className="pointer-events-none absolute -right-32 -bottom-24 h-72 w-72 rounded-full bg-fuchsia-500/25 blur-3xl animate-pulse" />
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_55%),radial-gradient(circle_at_bottom,rgba(244,114,182,0.12),transparent_55%)]" />

			<div className="relative w-full max-w-md">
				<div className="bg-linear-to-br from-cyan-500/70 via-sky-500/60 to-indigo-500/70 p-px rounded-3xl shadow-[0_22px_70px_rgba(15,23,42,0.9)] animate-[pulse_3s_ease-in-out_infinite]">
					<div className="rounded-3xl bg-slate-950/80 backdrop-blur-2xl px-8 py-9 flex flex-col gap-8 hover:-translate-y-1 hover:shadow-[0_26px_80px_rgba(15,23,42,1)] transition-all duration-500">
						{/* Header */}
						<div className="text-center space-y-3">
							<div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-1 text-xs tracking-wide text-slate-300/80 border border-slate-700/60">
								<span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
								<span>Start your mindful journey</span>
							</div>
							<div>
								<h1 className="text-3xl font-semibold tracking-wide text-cyan-300">
									Zenlife
								</h1>
								<p className="mt-1 text-sm text-slate-300/90 leading-relaxed">
									Create an account to unlock breathing exercises, gentle
									reminders and daily reflections.
								</p>
							</div>
						</div>

						{/* Form */}
						<form
							className="space-y-5"
							onSubmit={async (e) => {
								e.preventDefault();
								setError("");
								setLoading(true);
								try {
									const { user } = await createUserWithEmailAndPassword(
										auth,
										email,
										password
									);
									if (username.trim()) {
										await updateProfile(user, { displayName: username.trim() });
									}
									navigate("/dashboard", { replace: true });
								} catch (err) {
									setError(err.message ?? "Failed to create account");
								} finally {
									setLoading(false);
								}
							}}
						>
							<div className="space-y-2">
								<label className="block text-xs font-medium uppercase tracking-wide text-slate-300/80">
									Username
								</label>
								<input
									type="text"
									placeholder="your name"
									className="w-full rounded-2xl bg-slate-950/60 border border-slate-700/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/90 focus:ring-2 focus:ring-cyan-400/40 focus:bg-slate-950 transition"
									value={username}
									onChange={(e) => setUsername(e.target.value)}
								/>
							</div>

							<div className="space-y-2">
								<label className="block text-xs font-medium uppercase tracking-wide text-slate-300/80">
									Email
								</label>
								<input
									type="email"
									placeholder="you@example.com"
									className="w-full rounded-2xl bg-slate-950/60 border border-slate-700/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/90 focus:ring-2 focus:ring-cyan-400/40 focus:bg-slate-950 transition"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
								/>
							</div>

							<div className="space-y-2">
								<label className="block text-xs font-medium uppercase tracking-wide text-slate-300/80">
									Password
								</label>
								<div className="relative">
									<input
										type={showPassword ? "text" : "password"}
										placeholder="Choose a strong password"
										className="w-full rounded-2xl bg-slate-950/60 border border-slate-700/70 px-4 py-3 pr-20 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/90 focus:ring-2 focus:ring-cyan-400/40 focus:bg-slate-950 transition"
										value={password}
										onChange={(e) => setPassword(e.target.value)}
									/>
									<button
										type="button"
										onClick={() => setShowPassword((prev) => !prev)}
										className="absolute inset-y-0 right-2 my-1 rounded-xl px-3 text-xs font-medium text-cyan-300 bg-slate-900/70 hover:bg-slate-800/90 hover:text-cyan-200 transition"
									>
										{showPassword ? "Hide" : "Show"}
									</button>
								</div>
							</div>

							{error && (
								<p className="text-xs text-red-400">{error}</p>
							)}

							<button
								type="submit"
								disabled={loading}
								className="group relative w-full mt-1 overflow-hidden rounded-2xl bg-linear-to-r from-cyan-400 via-sky-500 to-indigo-500 py-3 text-sm font-semibold tracking-wide text-slate-950 shadow-[0_14px_40px_rgba(56,189,248,0.55)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_rgba(37,99,235,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 disabled:opacity-60 disabled:cursor-not-allowed"
							>
								<span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100" />
								<span className="relative">
									{loading ? "Creating account..." : "Sign up"}
								</span>
							</button>
						</form>

						{/* Footer */}
						<p className="mt-1 text-center text-xs text-slate-400/90">
							Already have an account?{" "}
							<Link
								to="/login"
								className="font-medium text-cyan-300 hover:text-cyan-200 hover:underline"
							>
								Log in
							</Link>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignUp;

