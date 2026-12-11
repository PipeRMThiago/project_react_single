import styles from "./cardCountry.module.css"


function CardCountry ({country}){
    return (
        <article className={styles.card}>
            <img src={country.flag.url_svg} alt="logo" />
            <h2>titulo</h2>
            <p>parrafo 1</p>
            <p>parrafo 2</p>
            <p>parrafo 3</p>

        </article>
    )
}

export default CardCountry;