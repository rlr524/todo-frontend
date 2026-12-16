import "./App.css";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import UserLogin from "./components/UserLogin";

function App() {
	return (
		<>
			<Header />
			<Routes>
				<Route path="/login" element={<UserLogin />} />
			</Routes>
			<UserLogin />
		</>
	);
}

export default App;
