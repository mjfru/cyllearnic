import { Link, useNavigate } from "react-router-dom";
import ToggleScript from "./ToggleScript";

const Header = () => {
	const navigate = useNavigate();

	const handleChange = (e) => {
		const targetLanguage = e.target.value;
		if (targetLanguage) {
			navigate(`/study/${targetLanguage}`);
		}
	};

	return (
		<header className="header">
			<div className="logo-container">
				<Link to="/" className="logo-link">
					<h1 className="logo">Cyllearnic</h1>
				</Link>
				<h2 className="sub-header">Learn Cyrillic Scripts</h2>
			</div>

			<nav className="nav-container">
				<Link to="/" className="navigation-link">
					Home
				</Link>
				<Link to="/about" className="navigation-link">
					About
				</Link>
				<div className="language-nav-container language-link">
					<label htmlFor="language-select">Learn: </label>
					<select
						onChange={handleChange}
						className="form-select form-select-sm language-option"
					>
						<option value="" defaultValue="---" className="language-option">
							---
						</option>
						<option value="bulgarian" className="language-option">
							Bulgarian
						</option>
						<option value="mongolian" className="language-option">
							Mongolian
						</option>
						<option value="russian" className="language-option">
							Russian
						</option>
						<option value="serbian" className="language-option">
							Serbian
						</option>
						<option value="ukrainian" className="language-option">
							Ukrainian
						</option>
					</select>
					<div className="header-toggles">
						<div className="cursive-toggle-container">
							<ToggleScript />
						</div>
					</div>
				</div>
			</nav>
			{/* <i className="fa-solid fa-sun fa-fw sun-icon"></i> */}
			{/* <i className="fa-solid fa-moon fa-fw moon-icon"></i> */}
		</header>
	);
};

export default Header;
