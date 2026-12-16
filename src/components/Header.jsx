import "./Header.css"
import appLogo from "../assets/notebook_icon.png";
import { Link } from "react-router-dom";

function Header() {
	return (
		<header className="app-header">
			<img src={appLogo} className="app-logo" alt="Todo App" />
		{/* TODO: Add Noto Sans Japanese as the default font for the site */}
		<h1>My Todo List</h1>
		<Link to="/login" className="login-link">Login</Link>
		</header>
	);
}

export default Header;
