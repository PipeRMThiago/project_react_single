import useCountries from "../../hooks/useCountries.jsx";
import CardCountry from "../cardCountry/CardCountry.jsx";
import styles from "./ListCountry.module.css"



function ListCountry() {
    const { error, loading, countries, nextPage, prevPage } = useCountries()

    if (loading) {
        return (
            <p className={styles.cargando}>La lista se está cargando desde la Patagonia</p>
        )
    }
    if (error) {
        return (
            <p>Ha ocurrido un {error.message}</p>
        )
    }
    if (countries.length > 0) {
        return (
            <>
                <div className={styles.pagination}>
                    <button className={styles.prevPage} onClick={prevPage}>Anterior</button>
                    <button className={styles.nextPage} onClick={nextPage}>Siguiente</button>
                </div>
                <section className={styles.listcountries}>
                    {countries
                        .filter((country) =>
                            country.flag?.url_svg !== "" &&
                            country.capitals?.length > 0
                        )
                        .map((country) => (
                            <CardCountry
                                key={country.cca3}
                                country={country}
                            />
                        ))
                    }
                </section>
                                <div className={styles.pagination}>
                    <button className={styles.prevPage} onClick={prevPage}>Anterior</button>
                    <button className={styles.nextPage} onClick={nextPage}>Siguiente</button>
                </div>

            </>
        )
    }
}

export default ListCountry;


