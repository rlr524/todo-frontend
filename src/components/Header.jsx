import "./Header.css"
import appLogo from "../assets/notebook_icon.png";

function Header() {
	return (
		<header className="app-header">
			<img src={appLogo} className="app-logo" alt="Todo App" />
		TODO: Add Noto Sans Japanese as the default font for the site
		<h1>My Todo List</h1>
		</header>
	);
}

export default Header;
