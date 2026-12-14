const API_URL = "https://api.restcountries.com/countries/v5";
import clave from "../apikey";




//Función general para todas las peticiones
async function fetchData(endpoint, signal, offset, limit) {
    try {

        const url = new URL(API_URL + endpoint); //creo una nueva url para meter los parametros a medida que cambie
        url.searchParams.append('limit', limit);
        url.searchParams.append('offset', offset);


        const result = await fetch(url.toString(), {
            signal: signal,
            headers: { 'Authorization': clave }
        });
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");

        }
        const data = await result.json();
        console.log(data);
        return data;

    } catch (error) {
        console.error(error);
        return {
            error: {
                nombre: error.name,
                mensaje: error.message,
            }
        }


    }

}


//-------------------  Obtener todos los países ----------------//
async function fetchCountries(signal, offset, limit) {
    return await fetchData("", signal, offset, limit);
}

//-------------------  Obtener un país ---------------------//
async function fetchCountriesById(id, signal) {
    return await fetchData(`/names.common/${id}`, signal);
}

export {
    fetchCountries,
    fetchCountriesById
}
