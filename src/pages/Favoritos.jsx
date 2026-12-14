import NavBar from "../components/navbar/NavBar";
import Footer from "../components/footer/Footer"
import { FavoritesContext } from "../context/FavoritesContext";
import CardCountry from "../components/cardCountry/CardCountry";
import { useContext } from "react";
import styles from "../pages/Favoritos.module.css"


function FavoritePage({ Country }) {

    const { favorites } = useContext(FavoritesContext);

    return (
        <>
            <NavBar />
            <main className={styles.favoritesPage}>

                {/* ENCABEZADO */}

                <h1 className={styles.encabezadoFav}>Tus películas favoritas</h1>




                {/* LISTADO DE FAVORITOS */}
                <section className={styles.favoritesContent}>
                    {favorites.length > 0 ? (
                        favorites.map((country) => (
                            <CardCountry
                                key={country.cca3 || country.name?.common || country.id}
                                country={country}
                                onSelectCountry={Country} className={styles.card}
                            />
                        ))
                    ) : (
                        <div className={styles.nofav}>
                            <h2 className={styles.title}>Todavía no tienes favoritos</h2>
                            <p>
                                Explora el mapamundo y conoce toda la info
                            </p>
                        </div>
                    )}


                </section>

            </main>
            <Footer />
        </>
    );
}

export default FavoritePage;