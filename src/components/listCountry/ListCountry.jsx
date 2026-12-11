import useCountries from "../../hooks/useCountries.jsx";
import CardCountry from "../cardCountry/CardCountry.jsx";



function ListCountry() {
    const { error, loading, countries, nextPage, prevPage } = useCountries()

    if (loading) {
        return (
            <p>Se están cargando los datos</p>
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
                <div>
                    <button className="prevPage" onClick={prevPage}>Anterior</button>
                    <button className="nextPage" onClick={nextPage}>Siguiente</button>
                </div>
                <section className="listcountries">
                    {countries.map((country) => (
                        <CardCountry country={country} key={country.names.official} />
                    ))}
                </section>
            </>
        )
    }
}

export default ListCountry;