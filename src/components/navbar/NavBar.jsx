
import { NavLink } from "react-router"
import styles from "./navBar.module.css"
import logo from "../../assets/img/tbp.webp"

function NavBar() {
    return (
        <nav className="barraNavegacion">
<NavLink to="/">
    <img src="../../assets/img/tbp.webp" alt="Logo" />
</NavLink>
            <ul>
                <li>
                    <NavLink to="/" className={({ isActive }) => isActive ? "nav-link selected" : "nav-link"}>
                        Inicio
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/favoritos" className={({ isActive }) => isActive ? "nav-link selected" : "nav-link"}>
                        Favoritos
                    </NavLink>
                </li>
            </ul>
        </nav>

    )
};

export default NavBar;