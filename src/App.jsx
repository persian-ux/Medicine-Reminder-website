import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import Dashboard from "./Pages/Dashboard";
import AddMedicine from "./Pages/AddMedicine";
import ViewSchedule from "./Pages/ViewSchedule";
import MedicineAlerts from "./MedicineAlerts";

const App = () => {
	return (
		<BrowserRouter>
			<MedicineAlerts />
			<Routes>
				<Route path="/" element={<Navigate to="/signup" replace />} />
				<Route path="/login" element={<Login />} />
				<Route path="/signup" element={<SignUp />} />
				<Route path="/dashboard" element={<Dashboard />} />
				<Route path="/add-medicine" element={<AddMedicine />} />
				<Route path="/schedule" element={<ViewSchedule />} />
			</Routes>
		</BrowserRouter>
	);
};

export default App;

