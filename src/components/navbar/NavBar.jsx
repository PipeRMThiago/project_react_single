
import { NavLink } from "react-router"
import styles from "./navBar.module.css"
import logo from "../../assets/img/tbp.webp"

function NavBar() {
    return (
        <nav className={styles.barraNavegacion}>
<NavLink to="/">
    <img src={logo} alt="Logo de TBP" className={styles.logo} />
</NavLink>
            <ul>
                <li>
                    <NavLink to="/" className={styles.enlaces}>
                        Inicio
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/favoritos" className={styles.enlaces}>
                        Favoritos
                    </NavLink>
                </li>
            </ul>
        </nav>

    )
};

export default NavBar;