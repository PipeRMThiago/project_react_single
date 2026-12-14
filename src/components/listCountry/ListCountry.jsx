import { useState } from "react";

import useCountries from "../../hooks/useCountries.jsx";
import CardCountry from "../cardCountry/CardCountry.jsx";
import styles from "./ListCountry.module.css"
import { ArrowBigUpDash } from "lucide-react";




function ListCountry() {

    const [searchText, setSearchText] = useState("");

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

                <div className={styles.searchContainer}>
                    <input
                        className={styles.searchInput}
                        type="text"
                        placeholder="Buscar país..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                </div>
                <div className={styles.pagination}>
                    <button className={styles.prevPage} onClick={prevPage}>Anterior</button>
                    <button className={styles.nextPage} onClick={nextPage}>Siguiente</button>
                </div>
                <section className={styles.listcountries}>
                    {

                    }        {countries
                        .filter((country) =>
                            country.flag?.url_svg !== "" &&
                            country.capitals?.length > 0
                        )
                        .filter((country) =>
                            country.names.official
                                .toLowerCase()
                                .includes(searchText.toLowerCase().trim())
                        )
                        .map((country) => (
                            <CardCountry
                                key={country.cca3}
                                country={country}
                            />
                        )
                        )
                    }        </section>
                <div className={styles.pagination}>
                    <button className={styles.prevPage} onClick={prevPage}>Anterior</button>
                    <button className={styles.nextPage} onClick={nextPage}>Siguiente</button>

                    <a href="#top" className={styles.volver}>
                        <ArrowBigUpDash size={35} />
                    </a>
                </div>

            </>
        )
    }
}

export default ListCountry;

