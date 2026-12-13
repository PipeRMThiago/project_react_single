import styles from "./cardCountry.module.css"


function CardCountry ({country}){
    return (
        <article className={styles.card}>
            <img src={country.flag.url_svg} alt="logo" />
            <h2>{country.names.official}</h2>
            <p>Capital: {country.capitals?.[0]?.name || "Sin capital"}</p>
            <p>Región: {country.region}</p>
            <p>Lenguaje: {country.languages?.[0]?.name}</p>
            <p>Móneda: {country.currencies?.[0]?.name}</p>

        </article>
    )
}

export default CardCountry;