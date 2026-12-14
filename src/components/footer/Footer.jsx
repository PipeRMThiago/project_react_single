import styles from "./footer.module.css";

function Footer() {
    return (
        <footer className={styles.pieDePagina}>
            <p>
                Este proyecto ha sido desarrollado con React con fines
                exclusivamente académicos y educativos.
            </p>

            <p>
                Realizado por Andrés Felipe Rincón Martínez para el
                Bootcamp Full Stack 2026.
            </p>
        </footer>
    );
}

export default Footer;
