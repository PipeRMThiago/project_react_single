import styles from "./cardCountry.module.css"
import { useContext } from "react";
import { Heart } from "lucide-react";
import { FavoritesContext } from "../../context/FavoritesContext";

function CardCountry({ country }) {
    const { isFavorite, toggleFavorite } = useContext(FavoritesContext);
    
    return (
        <article className={styles.card}>
            <img src={country.flag.url_svg} alt="logo" />
            <h2>{country.names.official}</h2>
            <p>Capital: {country.capitals?.[0]?.name || "Sin capital"}</p>
            <p>Región: {country.region}</p>
            <p>Lenguaje: {country.languages?.[0]?.name}</p>
            <p>Móneda: {country.currencies?.[0]?.name}</p>
            <span className={styles.fav} onClick={() => toggleFavorite(country)}>
                <Heart size={25} fill={isFavorite(country.codes.alpha_3) ? "currentColor" : "none"}
                />
            </span>

        </article>
    )
}

export default CardCountry;

