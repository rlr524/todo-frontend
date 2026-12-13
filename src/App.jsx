import { useState } from "react";
import appLogo from "./assets/notebook_icon.png";
import "./App.css";

function App() {
	const [count, setCount] = useState(0);

	return (
		<>
			<section id="center">
				<div className="hero">
					<img src={appLogo} className="app-logo" alt="Todo App" />
				</div>
				<div>
					<h1>Get started</h1>
					<p>
						Edit <code>src/App.jsx</code> and save to test{" "}
						<code>HMR</code>
					</p>
				</div>
				<button
					type="button"
					className="counter"
					onClick={() => setCount((count) => count + 1)}>
					Count is {count}
				</button>
			</section>
			<section id="spacer"></section>
		</>
	);
}

export default App;
